public class AccountQuickActionController {
    private final Account myAccount;

    // Constructor can be used to get the record Id from the URL
    // since we're not using a standard controller.
    public AccountQuickActionController() {
        // Get the record Id from the URL parameters
        String accountId = ApexPages.currentPage().getParameters().get('id');
        if (accountId != null) {
            myAccount = [SELECT Id, Name, Type FROM Account WHERE Id = :accountId];
        } else {
            myAccount = new Account();
        }
    }

    // Getter method to expose the Account object to the Visualforce page
    public Account getAccount() {
        return myAccount;
    }

    // This is the action method that the quick action will call
    public PageReference doSomethingQuick() {
        try {
            // Your custom business logic goes here.
            // For example, update the record's Type field.
            myAccount.Type = 'Customer - Direct';
            update myAccount;

            // Display a success message
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.CONFIRM, 'Account Type updated successfully!'));
            
            // Return null to stay on the same page and close the quick action modal
            return null;

        } catch (Exception e) {
            // Handle any errors
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'Error updating record: ' + e.getMessage()));
            return null;
        }
    }
}