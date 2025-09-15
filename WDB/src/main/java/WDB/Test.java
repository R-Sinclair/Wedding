package WDB;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;

import Tables1.UserTable;

import repository1.UserRepo;


@Component
public class Test implements CommandLineRunner{
	

  
    
	private UserRepo userRepo;
	UserTable user;


	

	
	@Override
	 public void run(String... args) throws Exception {
		
	
		
	/*	   String toEmail = "reuben.sinclair11@gmail.com";
	        String subject = "Test Subject";
	        String body = "Test Body";
	        try {
	            emailService.sendEmail(toEmail, subject, body);
	            System.out.println("Email sent successfully.");
	        } catch (Exception e) {
	            e.printStackTrace();
	           
	        }*/
		
	}/*
    @Bean
    public CommandLineRunner testInsert(UserRepo repo) {
        return args -> {
            UserTable user = new UserTable(
                "Alice Smith",
                "alice@example.com",
                "2",         // guest count
                "Vegetarian", // diet
                "Yes",       // attending
                "Excited to join!" // message
            );
            
            repo.save(user);
            System.out.println("✅ Saved user: " + user);
        };
    }*/
}

