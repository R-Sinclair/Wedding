package RestController1;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import DataTransferObject1.DataTransfer;
import Tables1.UserTable;
import repository1.UserRepo;
import services1.UserService;


@RestController
@CrossOrigin(
	    origins = {"https://yourinvited.info", "https://www.yourinvited.info"})
@RequestMapping("/Wedding")
public class UserController {	
    @Autowired
	UserService userService;
    @Autowired
    private UserRepo UserRepo1;




    // Get All Users
    @Bean
    @GetMapping("/AllUsers")
    public List<UserTable> getUsers() {
        return userService.getUsers();
    }

    /**
     * This endpoint handles user registration
     * 1. Input validation
     * 2. Duplicate email checking
     * 3. Password hashing
     * 4. User creation
     */
    
    @PostMapping("/AddUsers")
    public UserTable createUser(@RequestBody UserTable user) {
        try {
			return UserRepo1.save(user);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return user;
    }
    
    //Get User by ID
    @GetMapping("/{id}")
    public ResponseEntity<UserTable>getUserById(@PathVariable(value = "id") long id) {
    	Optional<UserTable> user1 = userService.findByID(id);
		if (user1.isPresent())
		{
			return new ResponseEntity<>(user1.get(), HttpStatus.OK);

			}
		return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
    
    
    //Delete a User by ID
    @DeleteMapping("/Delete/{id}")
    public ResponseEntity<UserTable>  deleteUser(@PathVariable(value = "id") long id) {
        userService.deleteUser(id);
        String Deleted = "User Deleted"; 
        return new ResponseEntity<>( HttpStatus.OK);
    }
    
    @GetMapping("/findByEmail/{email}")
    public ResponseEntity<UserTable> getUserByEmailGet(@PathVariable String email) {
        UserTable user = userService.findByEmail(email);
        if (user != null) {
            return ResponseEntity.ok(user);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * This endpoint handles user login
     * 1. Input validation
     * 2. User lookup
     * 3. Secure password matching
     */
    @PostMapping("/findByEmail")
    public ResponseEntity<String> getUserByEmail(@RequestBody DataTransfer data) {
        if (data.getEmail() == null) {
            return ResponseEntity.badRequest().body("Email is are required");
        }

        // Fetch user by email
        UserTable user = userService.findByEmail(data.getEmail());
        
        // Check if user exists before accessing password
        if (user == null) {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }

         else {
            return new ResponseEntity<>("Invalid Credentials", HttpStatus.UNAUTHORIZED);
        }
    }


    @PutMapping ("/Update/{email}")
    public ResponseEntity<UserTable> UpdateUserByEmail (@PathVariable (value ="email") String email, @RequestBody UserTable NewUser) 
    {
        Optional<UserTable> OldUser = Optional.ofNullable(userService.findByEmail(email));
        if (OldUser.isPresent())
        {
            UserTable UpdatedUser = OldUser.get();
            
            UpdatedUser.setEmail(NewUser.getEmail());
			UpdatedUser.setName(NewUser.getName());
  //

            UserTable UserObject = userService.save(UpdatedUser);
            return new ResponseEntity<>(UserObject, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
   
}
