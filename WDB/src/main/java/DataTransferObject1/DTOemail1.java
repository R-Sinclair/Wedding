package DataTransferObject1;

public class DTOemail1 {
    private String toEmail;
    private String subject;
    private String name;
    private String guests;
    private String diet;

   public DTOemail1(String toEmail, String subject, String guests, String diet, String name) 
   {
	   super();
	   this.toEmail = toEmail;
	   this.subject = subject;
	   this.name = name;
	   this.diet = diet;
	   this.guests = guests;
	   
	   }
   
    public String getSubject() {
    	return subject;
    }
    public void setSubject(String subject) 
    {
    	this.subject = subject;
    }
    public String getDiet() {
    	return diet;
    }
    public void setDiet(String diet) 
    {
    	this.diet = diet;
    }
    public String getName() {
    	return name;
    }
    public void setName(String name) 
    {
    	this.name = name;
    }
    public String getGuests() {
    	return guests;
    }
    public void setGuests(String guests) 
    {
    	this.guests = guests;
    }
    public String getToEmail() {
    	return toEmail;
    }
    public void setToEmail(String toEmail) 
    {
    	this.toEmail = toEmail;
    }
   }