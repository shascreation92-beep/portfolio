// A small mail server and CRM for the tests. GET / returns everything they received.
import http from "node:http";
import net from "node:net";

const mails = [];
const crm = [];

net
  .createServer((socket) => {
    let waiting = "";
    let message = null;
    const say = (line) => socket.write(`${line}\r\n`);
    socket.on("error", () => {});
    socket.on("data", (data) => {
      waiting += data.toString("utf8");
      for (let end = waiting.indexOf("\r\n"); end >= 0; end = waiting.indexOf("\r\n")) {
        const line = waiting.slice(0, end);
        waiting = waiting.slice(end + 2);
        if (message) {
          if (line !== ".") {
            message.push(line);
            continue;
          }
          const mail = message.join("\n");
          message = null;
          // A name with this word stands for a mail server that fails.
          if (mail.includes("MAILDOWN")) say("451 Try again later");
          else {
            mails.push(mail);
            say("250 Saved");
          }
        } else if (/^(EHLO|HELO|MAIL|RCPT|RSET|NOOP)/i.test(line)) say("250 OK");
        else if (/^DATA/i.test(line)) {
          message = [];
          say("354 Go on");
        } else if (/^QUIT/i.test(line)) {
          say("221 Bye");
          socket.end();
        } else say("502 Not known");
      }
    });
    say("220 Test mail server");
  })
  .listen(Number(process.env.SMTP_TEST_PORT), "127.0.0.1");

http
  .createServer((request, response) => {
    if (request.method !== "POST") return response.setHeader("content-type", "application/json").end(JSON.stringify({ mails, crm }));
    let body = "";
    request.on("data", (piece) => (body += piece)).on("end", () => {
      const lead = JSON.parse(body);
      crm.push(lead);
      // A name with this word stands for a CRM that is slow to answer.
      setTimeout(() => response.end("ok"), lead.name?.includes("SLOWCRM") ? 4000 : 0);
    });
  })
  .listen(Number(process.env.PORT), "127.0.0.1");
