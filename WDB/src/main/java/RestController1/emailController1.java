package RestController1;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import DataTransferObject1.DTOemail1;
import services1.EmailService1;


@RestController
@CrossOrigin(
	    origins = {"https://yourinvited.info", "https://www.yourinvited.info"})
@RequestMapping("/email")
public class emailController1 {

    @Autowired
    private EmailService1 emailservice;

    @PostMapping("/send")
    public String sendEmail(@RequestBody DTOemail1 emailRequest) {
        try {
           
			emailservice.sendEmail(emailRequest.getToEmail(), emailRequest.getSubject(), emailRequest.getName(),
					emailRequest.getDiet(), emailRequest.getGuests());
            return "Email sent successfully!";
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to send email.";
        }
    }
    @PostMapping("/noSend")
    public String sendNOEmail(@RequestBody DTOemail1 emailRequest) {
        try {
           
			emailservice.sendNOEmail(emailRequest.getToEmail(), emailRequest.getSubject(), emailRequest.getName(),
					emailRequest.getDiet(), emailRequest.getGuests());
            return "Email sent successfully!";
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to send email.";
        }
    }
}
