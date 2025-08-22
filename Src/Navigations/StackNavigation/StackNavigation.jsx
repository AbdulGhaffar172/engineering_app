import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../../Screens/SplashScreen/SplashScreen';
import LoginScreen from '../../Screens/LoginScreen/LoginScreen';
import ForgetPassword from '../../Screens/ForgetPassword/ForgetPassword';
import OtpScreen from '../../Screens/OtpScreen/OtpScreen';
import ParentScreen from '../../Screens/ParentScreen/ParentScreen';
import DrawerNavigation from '../DrawerNavigation/DrawerNavigation';
import CreateProject from '../../Screens/CreateProject/CreateProject';
import ProjectDetails from '../../Screens/ProjectDetails/ProjectDetails';
import TaskDetails from '../../Screens/TaskDetails/TaskDetails';
import CreateTask from '../../Screens/CreateTask/CreateTask';
import Client from '../../Screens/Client/Client';
import Resources from '../../Screens/Resources/Resources';
import ProjectList from '../../Components/ProjectList';
import TimeSheet from '../../Screens/TimeSheet/TimeSheet';
import Resource from '../../Screens/Resource/Resource';
import TaskTimeSheet from '../TaskTimeSheet/TaskTimeSheet';
import Reports from '../../Screens/Reports/Reports';
import GeneralSetting from '../../Screens/GeneralSetting/GeneralSetting';
import ChangePassword from '../../Screens/ChangePassword/ChangePassword';
import PrivacyPolicy from '../../Screens/PrivacyPolicy/PrivacyPolicy';
import TermsConditions from '../../Screens/Terms&Conditions/TermsConditions';
import Disclaimer from '../../Screens/Disclaimer/Disclaimer';
import ClientDetails from '../../Screens/ClientDetails/ClientDetails';
import Invoices from '../../Screens/Invoices/Invoices';
import UserDrawerNavigation from '../../User/Navigations/UserDrawerNavigation/UserDrawerNavigation';
import UserProjectDetails from '../../User/Screens/UserProjectDetails/UserProjectDetails';
import UserTaskDetails from '../../User/Screens/UserTaskDetails/UserTaskDetails';
import UserProjectReports from '../../User/Screens/UserProjectReports/UserProjectReports';
import UserTimeSheet from '../../User/Screens/UserTimeSheet/UserTimeSheet';
import UserGeneralSetting from '../../User/Screens/UserGeneralSetting/UserGeneralSetting';
import UserChangePassword from '../../User/Screens/UserChangePassword/UserChangePassword';
import UserPrivacyPolicy from '../../User/Screens/UserPrivacyPolicy/UserPrivacyPolicy';
import UserTermsCondition from '../../User/Screens/UserTermsCondition/UserTermsCondition';
import UserDisclaimer from '../../User/Screens/UserDisclaimer/UserDisclaimer';
import CreateInvoice from '../../Screens/CreateInvoice/CreateInvoice';
import InvoiceStepScreen from '../../Screens/InvoiceStepScreen/InvoiceStepScreen';
import InvoiceDetails from '../../Screens/InvoiceDetails/InvoiceDetails';
import ViewAllTaskScreen from '../../Screens/ViewAllTaskScreens/ViewAllTaskScreen';
import ViewAllActivities from '../../Screens/ViewAllActivities/ViewAllActivities';
import AddNewResource from '../../Screens/AddNewResource/AddNewResource';
import DetailedInvoice from '../../Screens/DetailedInvoice/DetailedInvoice';
import UserViewAllTask from '../../User/Screens/UserViewAllTask/UserViewAllTask';
import UserFieldDensityReportForm from '../../User/Screens/UserFieldDensityReportForm/UserFieldDensityReportForm';
import UserReport from '../../User/Screens/UserReport/UserReport';
import Companies from '../../Screens/Companies/Companies';
import CompanyProjects from '../../Screens/CompanyProjects/CompanyProjects';
import Expenses from '../../Screens/Expenses/Expenses';
import ExpenseDetails from '../../Screens/ExpenseDetails/ExpenseDetails';
import UserExpenses from '../../User/Screens/UserExpenses/UserExpenses';
import UserCreateExpense from '../../User/Screens/UserCreateExpense/UserCreateExpense';
import UserLeaves from '../../User/Screens/UserLeaves/UserLeaves';
import Leaves from '../../Screens/Leaves/Leaves';
import LeavesDetails from '../../Screens/LeavesDetails/LeavesDetails';
import UserAddLeave from '../../User/Screens/UserAddLeave/UserAddLeave';
import UserTasks from '../../User/Screens/UserTasks/UserTasks';
import UserProctorTestReport from '../../User/Screens/UserProctorTestReport/UserProctorTestReport';
import CreateClient from '../../Screens/CreateClient/CreateClient';
import CreateCompany from '../../Screens/CreateCompany/CreateCompany';

const Stack = createNativeStackNavigator();
const StackNavigation = () => {
  return (
     <NavigationContainer>
          <Stack.Navigator screenOptions={{headerShown: false}} 
          // initialRouteName='UserProctorGraphReport'
           >
           <Stack.Screen name="SplashScreen" component={SplashScreen} />
           <Stack.Screen name="LoginScreen" component={LoginScreen} />
           <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
           <Stack.Screen name="OtpScreen" component={OtpScreen} />
           <Stack.Screen name="ParentScreen" component={ParentScreen} />
           <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
           <Stack.Screen name="CreateProject" component={CreateProject} />
           <Stack.Screen name="ProjectDetails" component={ProjectDetails} />
           <Stack.Screen name="TaskDetails" component={TaskDetails} />
           <Stack.Screen name="CreateTask" component={CreateTask} />
           <Stack.Screen name="Client" component={Client} />
           <Stack.Screen name="Resources" component={Resources} />
           <Stack.Screen name="TimeSheet" component={TimeSheet} />
           <Stack.Screen name="Resource" component={Resource} />
           <Stack.Screen name="TaskTimeSheet" component={TaskTimeSheet} />
           <Stack.Screen name="Reports" component={Reports} />
           <Stack.Screen name="GeneralSetting" component={GeneralSetting} />
           <Stack.Screen name="ChangePassword" component={ChangePassword} />
           <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
           <Stack.Screen name="TermsConditions" component={TermsConditions} />
           <Stack.Screen name="Disclaimer" component={Disclaimer} />
           <Stack.Screen name="ClientDetails" component={ClientDetails} />
           <Stack.Screen name="Invoices" component={Invoices} />
           <Stack.Screen name="UserFieldDensityReportForm" component={UserFieldDensityReportForm} />
           <Stack.Screen name="UserDrawerNavigation" component={UserDrawerNavigation} />
           <Stack.Screen name='UserProjectDetails' component={UserProjectDetails} />
           <Stack.Screen name="UserTaskDetails" component={UserTaskDetails} />
           <Stack.Screen name="UserProjectReports" component={UserProjectReports} />
           <Stack.Screen name="UserTimeSheet" component={UserTimeSheet} />
           <Stack.Screen name="UserGeneralSetting" component={UserGeneralSetting} />
           <Stack.Screen name="UserChangePassword" component={UserChangePassword} />
           <Stack.Screen name="UserPrivacyPolicy" component={UserPrivacyPolicy} />
           <Stack.Screen name="UserTermsCondition" component={UserTermsCondition} />
           <Stack.Screen name="UserDisclaimer" component={UserDisclaimer} />  
           <Stack.Screen name="CreateInvoice" component={CreateInvoice} />  
           <Stack.Screen name="ViewAllTaskScreen" component={ViewAllTaskScreen} />
           <Stack.Screen name="ViewAllActivities" component={ViewAllActivities} />
           <Stack.Screen name="AddNewResource" component={AddNewResource} />
           <Stack.Screen name="DetailedInvoice" component={DetailedInvoice} />
           <Stack.Screen name="UserViewAllTask" component={UserViewAllTask} />
           <Stack.Screen name="InvoiceStepScreen" component={InvoiceStepScreen} options={({ route }) => ({ title: route.params?.title })} />
            <Stack.Screen name="InvoiceDetails" component={InvoiceDetails} />
            <Stack.Screen name="UserReport" component={UserReport} />
            <Stack.Screen name="Companies" component={Companies} />
            <Stack.Screen name="CompanyProjects" component={CompanyProjects} />
            <Stack.Screen name="Expenses" component={Expenses} />
            <Stack.Screen name="ExpenseDetails" component={ExpenseDetails} />
            <Stack.Screen name="UserExpenses" component={UserExpenses} />
            <Stack.Screen name="UserCreateExpense" component={UserCreateExpense} />
            <Stack.Screen name="UserLeaves" component={UserLeaves} />
            <Stack.Screen name="Leaves" component={Leaves} />
            <Stack.Screen name="LeavesDetails" component={LeavesDetails} />
            <Stack.Screen name="UserAddLeave" component={UserAddLeave} />
            <Stack.Screen name="UserTasks" component={UserTasks} />
            <Stack.Screen name="UserProctorTestReport" component={UserProctorTestReport} />
            <Stack.Screen name="CreateClient" component={CreateClient} />
            <Stack.Screen name="CreateCompany" component={CreateCompany} />
          </Stack.Navigator>
        </NavigationContainer>
  )
}

export default StackNavigation

const styles = StyleSheet.create({})