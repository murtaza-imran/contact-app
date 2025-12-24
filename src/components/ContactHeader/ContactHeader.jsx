import styles from "./ContactHeader.module.css";

const ContactHeader = () => {
  return (
    <div className={styles.contact_section}>
      <h1>CONTACT US</h1>
      <p>
        LET’S CONNECT! WE’RE HERE TO HELP AND WE’D LOVE TO HEAR FROM YOU.
        WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, REACH OUT
        THROUGH THE FORM, PHONE, EMAIL, OR SOCIAL MEDIA.
      </p>
    </div>
  );
};

export default ContactHeader;
