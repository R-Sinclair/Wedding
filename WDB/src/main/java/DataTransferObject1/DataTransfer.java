package DataTransferObject1;

import jakarta.persistence.Column;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class DataTransfer {
    @NotBlank(message = "Name is required")
    private String name;

		
	@Column(nullable = false, length = 50) // Not null, max length 50
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

	@NotBlank
	@Column(unique=true)
	String message;
	
	@NotBlank
	@Column(unique=true)
	String diet;
	

	@NotBlank
	@Column
	String guests;
	
	@NotBlank
	@Column(unique=true)
	String attending;
	
	public DataTransfer(String name, String email, String guests, String diet, String attending, String message) {
		super();
		this.name = name;
		this.email = email;
		this.guests = guests;
		this.diet = diet;
		this.attending = attending;
		this.message = message;
	}
	
	
	
	public String getName() {
		return name;
	}

	public void setlastName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}


	public String getMessage() {
		return message;
	}


	public void setMessage(String message) {
		this.message = message;
	}
	
	public String getDiet() {
		return diet;
	}


	public void setDiet(String diet) {
		this.diet = diet;
	}


	public String getAttending() {
		return attending;
	}


	public void setAttending(String attending) {
		this.attending = attending;
	}
	public String getGuests() {
		return guests;
	}

	public void setGuests(String guests) {
		this.guests = guests;
	}

	

	

}
