public class ContactPhoneValidation {
   
    /* public class FlowInput{
@InvocableVariable public string recordId;
}  */
   
    public class FlowOutput{
        @InvocableVariable public String objectname;
        public FlowOutput(String objName)
        {
            this.objectName = objName;
        }
    }
   
    @InvocableMethod(label='Get Contact Names' description='Get contact Details')
    public static FlowOutput[] validateUniquePhoneNumber(List<string> contactNumber){
        system.debug('contactNumber>>'+contactNumber);
        if(contactNumber[0].isNumeric()==false){
            FlowOutput[] results = new List<FlowOutput>();
            list<Contact> con = new list<Contact>();
            con = [select Id,Name, Phone from Contact where Name =:contactNumber];
            if(con.size() > 0){
                for(contact cc:con)
                {
                    if(cc.Name!=null)
                    {
                        //return  reun=' Thank You'+ cc.Name   +' Here are some options you might be interested in:';
                        // return FlowOutput out = new FlowOutput(' Thank You'+ cc.Name   +' Here are some options you might be interested in:');
                        results.add(new FlowOutput('Thank You '+ cc.Name));
                    }
                   
                }
            }          
           
            return results;
        }
        else{
            System.debug('contactNumber@@'+contactNumber);
            FlowOutput[] results = new List<FlowOutput>();
            FlowOutput[] results1 = new List<FlowOutput>();
            list<Contact> con = new list<Contact>();
            con = [select Id,Name, Phone from Contact where phone =:contactNumber];
           
            if(con.size() == 0){
                results1.add(new FlowOutput('Please Provide your name'));
                return results1;
               
            }
            if(con.size() > 0){
                for(contact cc:con)
                {
                    if(cc.Phone!=null)
                    {
                        //return  reun=' Thank You'+ cc.Name   +' Here are some options you might be interested in:';
                        // return FlowOutput out = new FlowOutput(' Thank You'+ cc.Name   +' Here are some options you might be interested in:');
                        results.add(new FlowOutput('Thank You '+ cc.Name));
                    }
                   
                }
            }
           
            return  results;  
        }
    }
   
   
}