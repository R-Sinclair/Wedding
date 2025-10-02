package services1;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService1 {

    @Autowired
    private JavaMailSender mailSender;

    private String fromEmail;

    @Transactional
    public void sendEmail(String toEmail, String subject, String guests, String diet, String name) throws MessagingException {
        if (mailSender == null) {
            throw new IllegalStateException("MailSender bean is not properly configured.");
        }

        MimeMessage mimeMessage = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

        helper.setFrom("reuben.inayawedding@gmail.com");
        helper.setTo(toEmail);
        helper.setSubject(subject);

        // RSVP Confirmation HTML
        String htmlContent = String.format("""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background-color: #5f6f57cc; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background-color: #f9f9f9; border-radius: 10px; }
                    .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    .highlight { font-weight: bold; color: #5f6f57cc; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>RSVP Confirmation</h1>
                    </div>
                    <div class="content">
                        <p>Dear %s,</p>
                        <p>Thank you for confirming your attendance. We are delighted to have you join us!</p>
                        
                        <p><span class="highlight">RSVP Details:</span></p>
                        <ul>
                            <li><strong>Name:</strong> %s</li>
                            <li><strong>Number of Guests:</strong> %s</li>
                            <li><strong>Dietary Requirements:</strong> %s</li>
                        </ul>
                        
                        <p>We look forward to seeing you in Morocco!</p>
                        
                        <p>If you have any questions, please contact me at 07304063006 or 
                        <a href="mailto:reuben.inayawedding@gmail.com">reuben.inayawedding@gmail.com</a></p>
                        
                        <p>Warm regards,<br>
                        Reuben & Inaya</p>
                    </div>
                    <div class="footer">
                        <p>
                        This email was sent to %s</p>
                    </div>
                </div>
            </body>
            </html>
            """, guests, guests, name, diet, toEmail);

        helper.setText(htmlContent, true); // true = HTML

        mailSender.send(mimeMessage);
    }
    public void sendNOEmail(String toEmail, String subject, String guests, String diet, String name) throws MessagingException {
        if (mailSender == null) {
            throw new IllegalStateException("MailSender bean is not properly configured.");
        }

        MimeMessage mimeMessage = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

        helper.setFrom("reuben.inayawedding@gmail.com");
        helper.setTo(toEmail);
        helper.setSubject(subject);

        // RSVP Confirmation HTML
        String htmlContent = String.format("""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background-color: #5f6f57cc; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background-color: #f9f9f9; border-radius: 10px; }
                    .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    .highlight { font-weight: bold; color: #5f6f57cc; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>RSVP Confirmation</h1>
                    </div>
                    <div class="content">
                        <p>Dear %s,</p>
                        <p>Thank you for confirming your attendance. Sorry you won't be able to join us.</p>
                        
                        <p><span class="highlight">RSVP Details:</span></p>
                        <ul>
                            <li><strong>Name:</strong> %s</li>
                            <li><strong>Number of Guests: N/A </li>
                            <li><strong>Dietary Requirements: N/A </li>
                        </ul>
                        
                        <p>We look forward to catching up when we're back from the wedding!</p>
                        
                        <p>If you have any questions, please contact me at 07304063006 or 
                        <a href="mailto:reuben.inayawedding@gmail.com">reuben.inayawedding@gmail.com</a></p>
                        
                        <p>Warm regards,<br>
                        Reuben & Inaya</p>
                    </div>
                    <div class="footer">
                        <p>
                        This email was sent to %s</p>
                    </div>
                </div>
            </body>
            </html>
            """, guests, guests, name, diet, toEmail);

        helper.setText(htmlContent, true); // true = HTML

        mailSender.send(mimeMessage);
    }
}
