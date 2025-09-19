import { inngest } from "../client.js";
import User from "../../models/user.model.js";
import { NonRetriableError } from "inngest";
import { sendMail } from "../../utils/mailer.js";

export const onUserSignup = inngest.createFunction(
  { id: "on-user-signup", retries: 2 },
  { event: "user/signup" },
  async ({ event, step }) => {
    try {
      const { email } = event.data;
      const user = await step.run("get-user-email", async () => {
        const userObject = await User.findOne({ email });
        if (!userObject) {
          throw new NonRetriableError("User no longer exist in our database");
        }
        return userObject;// Pipline 1
      });

      await step.run("send-welcome-email", async () => {
        const subject = `Welcome to the app`;
        const message = `Hi,
                \n\n
                Thanks for signing up. We're glad to have you onboard!`;

        await sendMail(user.email, message, subject);
      });

      return {success: true} // Pipline 2
    } catch (error) {
        console.error("❌ Error running step", error.message)
        return {success: false}
    }
  }
);
