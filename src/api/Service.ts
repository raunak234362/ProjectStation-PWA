/* eslint-disable @typescript-eslint/no-explicit-any */
import { toast } from "react-toastify";
import type {
  DepartmentPayload,
  EditEmployeePayload,
  EmployeePayload,
  FabricatorPayload,
  TeamMemberPayload,
  TeamPayload,
  UpdateTeamRolePayload,
  CreateLineItemGroupPayload,
} from "../interface";
import api from "./api";
class Service {
  //Get Logged-In User Detail
  static async GetUserByToken() {
    try {
      const response = await api.get(`user/me`);
      console.log("Signed In User detail-", response);
      if (response?.data) {
        const resData = response.data;
        const fabId =
          resData?.data?.FabricatorPointOfContacts?.[0]?.id ||
          resData?.FabricatorPointOfContacts?.[0]?.id ||
          resData?.data?.FabricatorPointOfContacts?.[0]?.fabricatorId ||
          resData?.FabricatorPointOfContacts?.[0]?.fabricatorId ||
          resData?.data?.user?.fabricatorID ||
          resData?.user?.fabricatorID ||
          resData?.data?.fabricatorID ||
          resData?.fabricatorID;

        if (fabId) {
          sessionStorage.setItem("fabricatorID", fabId);
        }
      }
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error while fetching logged-in user Detail", error);
    }
  }

  // Update employee
  static async UpdateEmployee(id: string, employeeData: EmployeePayload) {
    try {
      const response = await api.put(`employee/${id}`, employeeData);
      console.log(response);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error while updating Employee", error);
    }
  }

  //Add New Employee
  static async AddEmployee(employeeData: EmployeePayload) {
    try {
      const response = await api.post(`employee`, employeeData);
      console.log(response);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error while adding New User", error);
    }
  }

  //Fetch All Employee
  static async FetchAllEmployee() {
    try {
      const response = await api.get(`employee`);
      console.log(response);
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error fetching all Employee", error);
      console.log("Error fetching all Employee", error);
    }
  }
  //Fetch Employee by ROLE
  static async FetchEmployeeByRole(role: string) {
    try {
      const response = await api.get(`employee/role/${role}`);
      console.log(response);
      return response.data;
    } catch (error) {
      // //alert(error);
      console.log("Error fetching all Employee", error);
    }
  }

  // Fetch Employee by ID
  static async FetchEmployeeByID(id: string) {
    try {
      const response = await api.get(`employee/${id}`);
      console.log(response);
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error fetching Employee by ID", error);
      console.log("Error fetching Employee by ID", error);
    }
  }

  //Edit Employee By ID
  static async EditEmployeeByID(id: string, data: EditEmployeePayload) {
    try {
      const response = await api.put(`employee/update/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error fetching Employee by ID", error);
      console.log("Error fetching Employee by ID", error);
    }
  }

  //Add Department
  static async AddDepartment(departmentData: DepartmentPayload) {
    try {
      const response = await api.post(`department`, departmentData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error while adding New User", error);
    }
  }
  //All Departments
  static async AllDepartments() {
    try {
      const response = await api.get(`department`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error fetching all Employee", error);
      console.log("Error fetching all Employee", error);
    }
  }

  // Fetch Department by ID
  static async FetchDepartmentByID(id: string) {
    try {
      const response = await api.get(`department/department/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      //alert(error);
      console.log("Error fetching Employee by ID", error);
      console.log("Error fetching Employee by ID", error);
    }
  }

  //Edit Department
  static async EditDepartment(id: string, departmentData: DepartmentPayload) {
    try {
      const response = await api.put(
        `department/update/${id}`,
        departmentData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error editing Department", error);
    }
  }

  // Add team
  static async AddTeam(teamDataPayload: TeamPayload) {
    try {
      const response = await api.post(`team`, teamDataPayload, {
        headers: { "Content-Type": "application/json" },
      });
      console.log(response?.data);
      toast.success("Successfully added Team");
    } catch (error) {
      //alert(error);
      console.log("Error adding team", error);
    }
  }

  // Fetch All Team
  static async AllTeam() {
    try {
      const response = await api.get(`team`);
      console.log(response?.data);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error Fetching All Team", error);
      console.log("Error Fetching All Team", error);
    }
  }

  //Fetch team by Id
  static async GetTeamByID(id: string) {
    try {
      const response = await api.get(`team/${id}`);
      console.log(response?.data);
      return response?.data;
    } catch (error) {
      //alert(error);
      console.log("Error Fetching All Team", error);
    }
  }

  // Add Team Members
  static async AddTeamMembers(role: string, data: TeamMemberPayload) {
    try {
      const response = await api.post(`team/addMembers/${role}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response?.data);
      return response?.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Update role of Team Member
  static async UpdateTeamMemberRole(
    teamId: string,
    MemberData: UpdateTeamRolePayload,
  ) {
    try {
      const response = await api.put(`team/updateRole/${teamId}`, MemberData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response?.data);
      return response?.data;
    } catch (error) {
      console.log(error);
      console.log("Error Fetching All Team", error);
    }
  }

  // Add fabricator
  static async AddFabricator(fabricatorData: FormData | FabricatorPayload) {
    try {
      const response = await api.post(`fabricator`, fabricatorData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(" Fabricator API Response:", response);
      return response.data;
    } catch (error) {
      console.error(" Error while adding New Fabricator:", error);
      throw error;
    }
  }

  static async GetAllFabricators() {
    try {
      const response = await api.get(`fabricator/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      // console.log(" All Fabricators fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricators", error);
    }
  }

  // Fetch Fabricator by ID
  static async GetFabricatorByID(id: string) {
    try {
      const response = await api.get(`fabricator/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Fabricator fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricators", error);
    }
  }

  // Fetch POC by Fabricator ID
  static async GetFabricatorPOC(fabricatorId: string) {
    try {
      const response = await api.get(`fabricator/${fabricatorId}/poc`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Fabricator POC fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricator pocs", error);
    }
  }

  // Update Fabricator by ID
  static async EditFabricatorByID(id: string, data: FormData) {
    try {
      const response = await api.put(`fabricator/update/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("Fabricators Edited:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot edit fabricator", error);
    }
  }

  // Delete Fabricator by ID
  static async DeleteFabricator(id: string) {
    try {
      const response = await api.delete(`fabricator/${id}`);
      console.log("Fabricator deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot delete fabricator", error);
    }
  }

  // Add branch by Fabricator ID
  static async AddBranchByFabricator(data: any) {
    try {
      const response = await api.post(`fabricator/branch`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Fabricators fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricators", error);
    }
  }

  // Add Client by Fabricator ID
  static async AddClientByFabricator(fabricatorId: string, data: any) {
    try {
      const response = await api.post(`client/${fabricatorId}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Client added by Fabricator ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricators", error);
    }
  }

  // Fetch All Clients by Fabricator ID
  static async FetchAllClientsByFabricatorID(fabricatorId: string) {
    try {
      const response = await api.get(`client/byFabricator/${fabricatorId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Clients fetched by Fabricator ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find clients", error);
    }
  }

  // Fetch Client by ID
  static async FetchClientByID(clientID: string) {
    try {
      const response = await api.get(`client/byFabricator/${clientID}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Clients fetched by Fabricator ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find clients", error);
    }
  }

  //Add new RFQ
  static async addRFQ(formData: FormData, fabricatorName: string, rfqProjectName: string) {
    const response = await api.post(`rfq?fabricatorName=${encodeURIComponent(fabricatorName)}&rfqProjectName=${encodeURIComponent(rfqProjectName)}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  }

  //get all rfq for fabricator
  static async getAllRFQFab() {
    try {
      const response = await api.get(`rfq/fabricators/me`);
      console.log(" All RFQ fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs for fabricator", error);
    }
  }

  //Fetch all the RFQ
  static async FetchAllRFQ(
    page?: number,
    limit: number = 10,
    searchByProjectName?: string,
    status?: string
  ) {
    try {
      const response = await api.get(`rfq/all`, {
        params: {
          page,
          limit,
          searchByProjectName: searchByProjectName || undefined,
          status: status || undefined,
        },
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Data fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs", error);
    }
  }

  static async getAllRFQ(
    page?: number,
    limit: number = 10,
    searchByProjectName?: string,
    status?: string
  ) {
    return this.FetchAllRFQ(page, limit, searchByProjectName, status);
  }

  //Fetch RFQ by ID
  static async FetchRFQByID(rfqId: string) {
    try {
      const response = await api.get(`rfq/${rfqId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Data fetched by RFQ id:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs", error);
    }
  }

  // api for sents :
  static async RfqSent(
    page?: number,
    limit: number = 10,
    searchByProjectName?: string,
    status?: string
  ) {
    try {
      const response = await api.get(`rfq/sents`, {
        params: {
          page,
          limit,
          searchByProjectName: searchByProjectName || undefined,
          status: status || undefined,
        },
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" RFQ sents:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs", error);
    }
  }

  //api for recieved:
  static async RFQRecieved(
    page?: number,
    limit: number = 10,
    searchByProjectName?: string,
    status?: string
  ) {
    try {
      const response = await api.get(`rfq/received`, {
        params: {
          page,
          limit,
          searchByProjectName: searchByProjectName || undefined,
          status: status || undefined,
        },
        headers: {
          "Content-Type": "application/json",
        },
      });

      // console.log("  RFQ received:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs", error);
    }
  }

  // Client Admin Pending RFQs (Received)
  static async ClientAdminPendingRFQs() {
    try {
      // Assuming existing dashboard logic uses 'received' and filters it locally.
      // We'll use a specific endpoint if available, but for now mimicking the likely pattern or reusing received if auth handles it.
      // Given the pattern, let's try `rfq/received/clientAdmin`
      const response = await api.get(`rfq/pending/clientAdmin`);
      console.log("Client Admin RFQ received:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs for Client Admin", error);
    }
  }

  //get All RFQ FOR Client estimator
  static async GetClientEstimatorRFQ() {

    try {
      const response = await api.get(`rfq/all/clientEstimator`);
      console.log(" All RFQ fetched by Client Estimator:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfqs for Client Estimator", error);
    }
  }

  // Client Estimator DashboardData
 static async GetClientEstimatorDashboardData(){
   try {
     const response = await api.get(`dashBoardData/clientEstimator`);
      console.log(" All RFQ fetched by Client Estimator:", response.data);
      return response.data;
  } catch (error) {
    console.log(error)
  }
 }

  //getting rfqbyID
  static async GetRFQbyId(rfqId: string) {
    try {
      const response = await api.get(`rfq/getById/${rfqId}`);
      console.log(" All rfq fetched by rfq ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfq", error);
      throw error;
    }
  }

  //getting Internal RFQ by ID
  static async GetInternalRFQByID(rfqId: string) {
    try {
      // NOTE: Adjust endpoint if backend is different
      const response = await api.get(`rfq/getById/${rfqId}`);
      console.log(" All internal rfq fetched by rfq ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find internal rfq", error);
      throw error;
    }
  }

  //getting CD RFQ by ID
  static async GetCDRFQByID(rfqId: string) {
    try {
      // NOTE: Adjust endpoint if backend is different
      const response = await api.get(`rfq/getById/${rfqId}`);
      console.log(" All cd rfq fetched by rfq ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find cd rfq", error);
      throw error;
    }
  }

  // Update RFQ by ID
  static async UpdateRFQById(rfqId: string, data: any, fabricatorName: string, rfqProjectName: string) {
    try {
      const response = await api.put(`rfq/update/${rfqId}?fabricatorName=${encodeURIComponent(fabricatorName)}&rfqProjectName=${encodeURIComponent(rfqProjectName)}`, data);
      console.log("RFQ updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot update rfq", error);
    }
  }
  //rfq for route for adding the connection engineers

  static async getConnectionEngineerQuotation() {
    try {
      const response = await api.get(`rfq/connectionEngineers`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Connection Engineer :", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get connection engineer", error);
    }
  }

  // Add Connection Designer Quotation Response
  static async addConnectionDesignerQuotation(formData: FormData) {
    try {
      const response = await api.post(`connectionDesignerQuota/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Connection Designer Quotation added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add connection designer quotation", error);
      throw error;
    }
  }

  static async GetConnectionDesignerQuotaByID(id: string) {
    try {
      const response = await api.get(`connectionDesignerQuota/${id}`, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      console.log(response)
      return response.data
    } catch (error) {
      console.log(error)
    }
  }

  //GetAllConnectionDesignerQuata
  static async GetAllConnectionDesignerQuata() {
    try {
      const response = await api.get(`connectionDesignerQuota/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("All Connection Designer Quata fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get all connection designer quata", error);
    }
  }

  // Get all quotations for an RFQ
  static async getQuotationsByRFQ(rfqId: string) {
    try {
      const response = await api.get(
        `connectionDesignerQuota/${rfqId}/quotations`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log("Quotations fetched for RFQ:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get quotations", error);
    }
  }

  // Add reply to quotation response
  static async addQuotationReply(formData: FormData, quotationId: string) {
    try {
      const response = await api.post(
        `connectionDesignerQuota/${quotationId}/replies`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      console.log("Quotation reply added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add quotation reply", error);
      throw error;
    }
  }

  // Add CD Quota Response
  static async addCDQuotaResponse(data: FormData | any) {
    try {
      const isFormData = data instanceof FormData;
      const response = await api.post(`CDQuotaResponse`, data, {
        headers: {
          "Content-Type": isFormData ? "multipart/form-data" : "application/json",
        },
      });
      console.log("CD Quota Response added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add CD Quota Response", error);
      throw error;
    }
  }

  // Get all CD Quota Responses
  static async getAllCDQuotaResponses() {
    try {
      const response = await api.get(`CDQuotaResponse/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("All CD Quota Responses fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get all CD Quota Responses", error);
    }
  }

  // Get CD Quota Response by ID
  static async getCDQuotaResponseById(id: string) {
    try {
      const response = await api.get(`CDQuotaResponse/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("CD Quota Response by ID fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get CD Quota Response by ID", error);
    }
  }

  // Update CD Quota Response
  static async updateCDQuotaResponse(id: string, data: FormData | any) {
    try {
      const isFormData = data instanceof FormData;
      const response = await api.put(`CDQuotaResponse/${id}`, data, {
        headers: {
          "Content-Type": isFormData ? "multipart/form-data" : "application/json",
        },
      });
      console.log("CD Quota Response updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot update CD Quota Response", error);
      throw error;
    }
  }

  // Delete CD Quota Response
  static async deleteCDQuotaResponse(id: string) {
    try {
      const response = await api.delete(`CDQuotaResponse/${id}`);
      console.log("CD Quota Response deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot delete CD Quota Response", error);
    }
  }

  // Get CD Quota Responses by Quota ID
  static async getCDQuotaResponsesByQuotaId(quotaId: string) {
    try {
      const response = await api.get(`CDQuotaResponse/quota/${quotaId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("CD Quota Responses by Quota ID fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot get CD Quota Responses by Quota ID", error);
    }
  }

  //Delete RFQ by ID
  static async DeleteRFQById(rfqId: string) {
    const response = await api.delete(`rfq/${rfqId}`);
    console.log("RFQ deleted:", response.data);
    return response.data;
  }
  //RESPONSES
  // GET RFQ responses by ID
  static async getRFQResponses(rfqId: string) {
    try {
      const response = await api.get(`rfq/${rfqId}/responses`);
      console.log("RFQ responses fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfq responses", error);
      throw error;
    }
  }

  // GET single RFQ response by ID
  static async getRFQResponseById(id: string) {
    try {
      const response = await api.get(`rfq/responses/${id}`);
      console.log("RFQ response fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfq response", error);
      throw error;
    }
  }

 
  //response post request
  static async addResponse(formData: FormData, responseId: string, fabricatorName: string, rfqProjectName: string) {
    const response = await api.post(`rfq/${responseId}/responses?fabricatorName=${encodeURIComponent(fabricatorName)}&rfqProjectName=${encodeURIComponent(rfqProjectName)}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  }

  //rfq followups:
  static async addRFQFollowups(formData: FormData, rfqId: string, fabricatorName: string, rfqProjectName: string) {
    try {
      const response = await api.post(`rfq/${rfqId}/followups?fabricatorName=${encodeURIComponent(fabricatorName)}&rfqProjectName=${encodeURIComponent(rfqProjectName)}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("RFQ followups added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add RFQ followups", error);
    }
  }

  //rfq file

  static async viewRfqFile(Id: string, fileId: string) {
    try {
      const response = await api.get(`rfq/followups/viewFile/${Id}/${fileId}`);
      console.log("RFQ file fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot fetch RFQ file", error);
    }
  }


  //Add Vendor
  static async AddVendor(data: FormData | any) {
    console.log(data);

    try {
      const response = await api.post(`vendors/`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Fetch All Vendor
  static async FetchAllVendor() {
    try {
      const response = await api.get(`vendors/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All vendor fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find vendor", error);
    }
  }

  //Fetch Vendor By ID
  static async FetchVendorByID(id: string) {
    try {
      const response = await api.get(`vendors/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All vendor fetched by vendor ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find vendor", error);
    }
  }

  //Update Vendor By ID
  static async UpdateVendorByID(id: string, data: any) {
    try {
      const response = await api.put(`vendors/update/${id}`, data);
      console.log("Vendor updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot update vendor", error);
    }
  }

  //Delete Vendor By ID
  static async DeleteVendorByID(id: string) {
    try {
      const response = await api.delete(`vendors/id/${id}`);
      console.log("Vendor deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot delete vendor", error);
    }
  }

  //Add Connection Designer
  static async AddConnectionDesigner(data: FormData | any) {
    console.log(data);

    try {
      const response = await api.post(`connectionDesign`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch All Connection Designer
  static async FetchAllConnectionDesigner() {
    try {
      const response = await api.get(`connectionDesign/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Fetch Connection Designer By ID
  static async FetchConnectionDesignerByID(id: string) {
    try {
      const response = await api.get(`connectionDesign/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Fetch Connection Designer By ID
  static async FetchConnectionQuotationByDesignerID(id: any) {
    try {
      const response = await api.get(`connectionDesignerQuota/designer/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // fgetch connectiondesigner All quotatioN
  static async FetchAllConnectionQuotation() {
    try {
      const response = await api.get(`rfq/connectionEngineers`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Update Connection Designer By ID
  static async UpdateConnectionDesignerByID(id: string, data: FormData | any) {
    try {
      const response = await api.put(`connectionDesign/update/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Add Estimation
  static async AddEstimation(formData: FormData) {
    try {
      const response = await api.post(`estimation/estimations`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Add Estimation
  static async AllEstimation() {
    try {
      const response = await api.get(`estimation/estimations`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Get Estimation By ID
  static async GetEstimationById(id: string) {
    try {
      const response = await api.get(`estimation/estimations/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Update Estimation By ID
  static async UpdateEstimationById(id: string, data: any) {
    try {
      const response = await api.put(`estimation/estimations/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Add Estimation Task
  static async AddEstimationTask(formData: FormData) {
    try {
      const response = await api.post(`estimation/estimation-tasks`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Estimation Task For Assignee
  static async GetEstimationTaskForAssignee() {
    try {
      const response = await api.get(`estimation/estimation-tasks/my`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get all assigned estimation task
  static async GetAllAssignedEstimationTask() {
    try {
      const response = await api.get(`estimation/estimation-tasks/my/all`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get Estimation Task By ID
  static async GetEstimationTaskById(id: string) {
    try {
      const response = await api.get(`estimation/estimation-tasks/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Estimation Task Start by ID
  static async StartEstimationTaskById(id: string) {
    try {
      const response = await api.post(`task/EST/start/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Estimation Task Pause By ID
  static async PauseEstimationTaskById(id: string, data: any) {
    try {
      const response = await api.patch(`task/EST/pause/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Estimation Task Resume By ID
  static async ResumeEstimationTaskById(id: string) {
    try {
      const response = await api.post(`task/EST/resume/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Estimation Task End by ID
  static async EndEstimationTaskById(id: string, data: any) {
    try {
      const response = await api.post(`task/EST/end/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Summary Estimation Task By ID
  static async SummaryEstimationTaskById(id: string) {
    try {
      const response = await api.get(`task/EST/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Line Item Group
  static async CreateLineItemGroup(data: CreateLineItemGroupPayload) {
    try {
      const response = await api.post(`estimation/line-items`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //fetch Group by ID
  static async FetchGroupById(id: string) {
    try {
      const response = await api.get(`estimation/line-items/group/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //update Group by ID
  static async UpdateGroupById(id: string, data: any) {
    try {
      const response = await api.put(`estimation/line-items/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //fetch Line item group
  static async FetchLineItemGroup(id: string) {
    try {
      const response = await api.get(`estimation/line-items/groups/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //fetch Line item group List
  static async FetchLineItemGroupList(id: string) {
    try {
      const response = await api.get(`estimation/line-items/Bygroup/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Update Line Item By ID
  static async UpdateLineItemById(id: string, data: any) {
    try {
      const response = await api.put(
        `estimation/line-items/update/${id}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // add new Line Item
  static async AddLineItem(data: any) {
    try {
      const response = await api.post(`estimation/line-items/item`, data);
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }
  // Add Group
  static async AddGroup(data: any) {
    try {
      const response = await api.post(`chat/group/`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Group added", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Add Project
  static async AddProject(formData: FormData) {
    try {
      const response = await api.post(`project/projects`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  // Get All Projects
  static async GetAllProjects(
    page?: any,
    limit?: any,
    search?: any,
    managerName?: any,
    fabricatorName?: any,
    stage?: any,
    startDate?: any,
    endDate?: any
  ) {
    try {
      const params: any = {};
      if (page !== undefined && page !== null && page !== "") params.page = page;
      if (limit !== undefined && limit !== null && limit !== "") params.limit = limit;
      if (search) params.search = search;
      if (managerName && managerName !== "All Managers") params.managerName = managerName;
      if (fabricatorName && fabricatorName !== "All Fabricators") params.fabricatorName = fabricatorName;
      if (stage && stage !== "All Stages") params.stage = stage;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const response = await api.get(`project/projects`, {
        params,
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get Project By ID
  static async GetProjectById(id: string) {
    try {
      const response = await api.get(`project/projects/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }


  // Get Project Overall Dashboard
  static async GetProjectOverallDashboard(id: string, stage: string) {
    try {
      const response = await api.get(`project/${id}/dashboard/${stage}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Edit Project By ID
  static async EditProjectById(id: string, data: any) {
    try {
      const response = await api.put(`project/projects/${id}`, data);
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Add Project Milestone
  static async AddProjectMilestone(data: any) {
    try {
      const response = await api.post(`mileStone/`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get Project Milestone By ID
  static async GetProjectMilestoneById(id: string) {
    try {
      const response = await api.get(`mileStone/project/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // update exsting milestone y Id
  static async EditExistingMilestoneByID(id: string, data: any) {
    try {
      const response = await api.put(`mileStone/existing/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // edit milestone by ID
  static async EditMilestoneById(id: string, data: any) {
    try {
      const response = await api.put(`mileStone/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Update the completion percent by milestone id
  static async UpdateCompletionPercentById(id: string, data: any) {
    try {
      const response = await api.put(`mileStone/completion/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get All Documents by Project ID
  static async GetAllDocumentsByProjectId(projectId: string) {
    try {
      const response = await api.get(`project/getAllDocuments/${projectId}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Get mileston by ID
  static async GetMilestoneById(id: string) {
    try {
      const response = await api.get(`mileStone/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Delete milestone by ID
  static async DeleteMilestoneById(milestoneId: string) {
    try {
      const response = await api.delete(`mileStone/${milestoneId}`);
      console.log("Milestone deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error deleting milestone:", error);
      throw error;
    }
  }

  // Create milestone response
  static async CreateMilestoneResponse(formData: FormData) {
    try {
      const response = await api.post(`mileStone/responses`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Milestone response created:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error creating milestone response:", error);
      throw error;
    }
  }

  // Update milestone response status
  static async UpdateMilestoneResponseStatus(
    parentResponseId: string,
    data: any,
  ) {
    try {
      const response = await api.patch(
        `mileStone/responses/${parentResponseId}/status`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log("Milestone response status updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error updating milestone response status:", error);
      throw error;
    }
  }

  // Get milestone response by ID
  static async GetMilestoneResponseById(id: string) {
    try {
      const response = await api.get(`mileStone/responses/${id}`);
      console.log("Milestone response fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching milestone response:", error);
      throw error;
    }
  }

  // View milestone response file
  static async ViewMilestoneResponseFile(responseId: string, fileId: string) {
    try {
      const response = await api.get(
        `mileStone/response/${responseId}/viewFile/${fileId}`,
      );
      console.log("Milestone response file:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error viewing milestone response file:", error);
      throw error;
    }
  }

  //Fetch WBS-Template
  static async GetWBSTemplate() {
    try {
      const response = await api.get(`project/wbs/bundles`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // fetch bundle by ProjectID
  static async GetBundleByProjectId(projectId: string) {
    try {
      const response = await api.get(`project/projects/${projectId}/bundles`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //fetch the line item from the wbsID
  static async GetWBSLineItem(wbsId: string) {
    try {
      const response = await api.get(
        `project/project-wbs/${wbsId}/line-items`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // patch the LineItem
  static async UpdateLineItem(id: string, data: any) {
    try {
      const response = await api.patch(`project/line-items/${id}/`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Add WBS Template
  static async AddWBSTemplate(data: any) {
    try {
      const response = await api.post(`project/wbs-templates`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //add wbs from wbs template by project id
  static async AddWBSFromTemplate(projectId: string, wbsData: any) {
    try {
      const response = await api.post(
        `project/projects/${projectId}/wbs/expand`,
        wbsData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Add WBS in Project
  static async AddWBSInProject(projectId: string) {
    try {
      const response = await api.post(
        `project/projects/${projectId}/wbs
`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get WBS By Project ID
  static async GetWBSByProjectId(projectId: string) {
    try {
      const response = await api.get(`project/projects/${projectId}/wbs`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get WBS By ID
  static async GetWBSLineItemById(
    projectId: string,
    id: string,
    stage: string,
  ) {
    try {
      const response = await api.get(
        `project/projects/${projectId}/stages/${stage}/wbs/${id}/line-items`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Update WBS line-item by ProjectId, wbsId and line-item ID
  static async UpdateWBSLineItem(
    projectId: string,
    lineItemId: string,
    data: any,
  ) {
    try {
      const response = await api.patch(
        `project/projects/${projectId}/line-items/${lineItemId}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch All Chats
  static async AllChats() {
    try {
      const response = await api.get(`chat/recent`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Fabricators fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find fabricators", error);
    }
  }

  // Add Group Members
  static async AddGroupMembers(data: any) {
    try {
      const response = await api.post(`chat/group/members`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Group members added", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch Group Members
  static async GetGroupMembers(groupId: string) {
    try {
      const response = await api.get(`chat/group/${groupId}/members`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Group members fetched", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Delete Group Member
  static async DeleteGroupMember(groupId: string, memberId: string) {
    try {
      const response = await api.delete(
        `chat/group/${groupId}/member/${memberId}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(" Group member deleted", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Get Project Notes
  static async GetProjectNotes(projectId: string) {
    try {
      const response = await api.get(`project/projects/${projectId}/notes`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Project notes fetched", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Create Project Note
  static async CreateProjectNote(projectId: string, data: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(
        `project/projects/${projectId}/notes?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      console.log(" Project note created", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Delete Group------------------------------------------------
  static async DeleteGroup(groupId: string) {
    try {
      const response = await api.delete(`chat/group/${groupId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Group deleted", response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch Chats by Group ID
  static async ChatByGroupID(groupId: string, lastId?: string | undefined) {
    console.log(lastId);

    try {
      // lastId is optional so handle it properly
      // const url = lastId
      //   ? `chat/group/${groupId}/history/${lastId}`
      //   : `chat/group/${groupId}/history`;
      const url = `chat/group/${groupId}/history/${lastId}`;

      const response = await api.get(url, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Chats by Group ID fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Cannot find chats by group ID", error);
      throw error;
    }
  }

  //RFI components
  //Add new RFI----------------------------------------------------
  static async addRFI(formData: FormData, fabricatorName: string, projectName: string) {
    const response = await api.post(`rfi?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  }

  //pending RFIs
  static async pendingRFIs() {
    try {
      const response = await api.get(`rfi/pendingRFIs`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("pending RFIs:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find pending RFIs", error);
    }
  }

  // Client Admin Pending RFIs
  static async ClientAdminPendingRFIs() {
    try {
      const response = await api.get(`rfi/pending/clientAdmin`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Client Admin pending RFIs:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find pending RFIs for Client Admin", error);
    }
  }

  static async ClientAdminPendingSubmittals() {
    try {
      const response = await api.get(`submittal/pending/clientAdmin`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Client Admin pending RFIs:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find pending RFIs for Client Admin", error);
    }
  }

  //Pending Submittals of Connection DesignerEngineer
  static async ConnectionDesignerEngineerPendingSubmittals() {
    try {
      const response = await api.get(`mileStone/pendingSubmittals/connectionDesignerEngineer`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Connection Designer Engineer pending RFIs:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find pending RFIs for Connection Designer Engineer", error);
    }
  }

  static async RfiSent() {
    try {
      const response = await api.get(`rfi/sents`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" RFI sents:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfIs", error);
    }
  }

  static async RfiRecieved() {
    try {
      const response = await api.get(`rfi/received`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("  RFI received:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfi's", error);
    }
  }
  static async GetRFIbyId(rfiId: string) {
    try {
      const response = await api.get(`rfi/getById/${rfiId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All rfi fetched by rfi ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfi", error);
    }
  }

  //get RFI by ProjectId
  static async GetRFIByProjectId(projectId: string) {
    try {
      const response = await api.get(`rfi/project/${projectId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All rfi fetched by rfi ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfi", error);
    }
  }

  static async EditRFIByID(id: string, data: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`rfi/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("RFI Edited:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find RFI", error);
    }
  }
  //RFI responses
  static async addRFIResponse(formData: FormData, responseId: string, fabricatorName: string, projectName: string) {
    const response = await api.post(`rfi/${responseId}/responses?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);

    return response.data;
  }

  static async GetRFIResponsebyId(rfiId: string) {
    try {
      const response = await api.get(`rfi/responses/${rfiId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All rfq fetched by rfq ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find rfq", error);
    }
  }

  // get rfi received by Project ID
  static async GetReceivedRFIByProjectId(projectId: string) {
    try {
      const response = await api.get(`rfi/received/${projectId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("cannot find rfi", error);
    }
  }

  //getrfisentbyproId
  static async GetRFISentByProId(projectId: string) {
    try {
      const response = await api.get(`rfi/sents/${projectId}`, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      console.log(' All rfi fetched by rfi ID:', response.data)
      return response.data
    } catch (error) {
      console.error('cannot find rfi', error)
    }
  }

  //submitals route ----------------------------------------------
  static async AddSubmittal(formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`submittal/?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);
      console.log("Submittal added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add submittal", error);
      throw error;
    }
  }

  //pending submittals
  static async PendingSubmittal() {
    try {
      const response = await api.get(`submittal/pendingSubmittal`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("cannot find submittals", error);
    }
  }

  //All Submitals
  static async SubmittalSent() {
    try {
      const response = await api.get(`submittal/sent`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("cannot find submittals", error);
    }
  }

  static async SubmittalRecieved() {
    try {
      const response = await api.get(`submittal/received`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response.data;
    } catch (error) {
      console.error("cannot find submittal's", error);
    }
  }

  // get received submittals by ProjectId
  static async GetReceivedSubmittalByProjectId(projectId: string) {
    try {
      const response = await api.get(`submittal/received/${projectId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("cannot find submittal", error);
    }
  }

  static async GetSubmittalbyId(Id: string) {
    try {
      const response = await api.get(`submittal/${Id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("cannot find submittal", error);
    }
  }

  // update submittal version by ID
  static async updateSubmittalVersionById(id: string, data: FormData | any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`submittal/${id}/versions?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log('Submittal version updated:', response.data)
      return response.data
    } catch (error) {
      console.error('cannot update submittal version', error)
    }
  }

  //Update submittal patch method by id (partial update, e.g. milestone ID only)
  static async updateSubmittalById(id:string, data:any){
    try {
      const response = await api.patch(`submittal/${id}`,data)
      return response.data
    } catch (error) {
      console.error('cannot update submittal', error)
      throw error
    }
  }

  //submittal responses
  static async addSubmittalResponse(formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`submittal/responses?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);
      console.log("submittal response added:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot add submittal response", error);
      throw error;
    }
  }
  static async GetSubmittalResponsebyId(subId: string) {
    try {
      const response = await api.get(`submittal/responses/${subId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All submittals fetched by sub ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find sub", error);
    }
  }
  // submittalsentbyprojectid:
  static async SubmittalSentByProjectId(projectId: string) {
    try {
      const response = await api.get(`submittal/sents/${projectId}`, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      console.log(' All submittals fetched by project ID:', response.data)
      return response.data
    } catch (error) {
      console.error('cannot find submittal', error)
    }
  }
  //submittal by project id :
  static async GetSubmittalByProjectId(projectId: string) {
    try {
      const response = await api.get(`submittal/project/${projectId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All submittals fetched by project ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find submittal", error);
    }
  }

  //change Order ---------------------------------------------
  static async ChangeOrder(formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`changeOrder/?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // pending Co
  static async PendingCo() {
    try {
      const response = await api.get(`changeOrder/pendingCOs`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Pending Co:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Co", error);
    }
  }

  // Client Admin Pending COs
  static async ClientAdminPendingCOs() {
    try {
      const response = await api.get(`changeOrder/pending/clientAdmin`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Client Admin Pending Co:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Co for Client Admin", error);
    }
  }

  static async GetChangeOrder(projectId: string) {
    try {
      const response = await api.get(`changeOrder/project/${projectId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Co fetched by projectID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find CO", error);
    }
  }

  // Get CO responses by CO ID (GET /changeOrder/{coId}/responses)
  static async GetChangeOrderResponseById(id: string) {
    try {
      const response = await api.get(`changeOrder/${id}/responses`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("CO responses fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find CO responses", error);
      throw error;
    }
  }

  // Get change order by iD
  static async GetChangeOrderById(id: string) {
    try {
      const response = await api.get(`changeOrder/byId/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Co fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find CO", error);
    }
  }

  // Get change order response by response id
  static async GetChangeOrderResponseByResponseId(id: string) {
    try {
      const response = await api.get(`changeOrder/responses/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("CO response fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find CO response", error);
      throw error;
    }
  }

  //update Co
  static async EditCoById(id: string, data: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`changeOrder/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("co Edited:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find CO", error);
    }
  }
  //response routes
  static async addCOResponse(formData: FormData, responseId: string, fabricatorName: string, projectName: string) {
    const response = await api.post(
      `changeOrder/${responseId}/responses?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`,
      formData,
    );

    return response.data;
  }

  // Change Order Table Methods
  static async GetAllCOTableRows(coId: string) {
    try {
      const response = await api.get(`changeOrder/${coId}/table`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching CO table rows:", error);
    }
  }

  static async addCOTable(data: any, coId: string) {
    try {
      const response = await api.post(`changeOrder/${coId}/table`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error saving CO table:", error);
      throw error;
    }
  }

  //Add Task
  static async AddTask(data: any) {
    console.log(data);
    try {
      const response = await api.post(`task/`, data);
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  // update task by ID
  static async UpdateTaskById(id: string, data: any) {
    try {
      const response = await api.put(`task/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  //Get All Task
  static async GetAllTask() {
    try {
      const response = await api.get(`task/getAllTasks`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Task fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Task", error);
    }
  }
  //Get All Task
  static async GetMyTask() {
    try {
      const response = await api.get(`task/user/tasks`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Task fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Task", error);
    }
  }

  //non-completed-tasks
  static async GetNonCompletedTasks() {
    try {
      const response = await api.get(`task/user/non-completed-tasks`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Task fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Task", error);
    }
  }

  //Get Task by ID
  static async GetTaskById(id: string) {
    try {
      const response = await api.get(`task/${id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" All Task fetched by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot find Task", error);
    }
  }

  //Task Start
  static async TaskStart(id: string) {
    try {
      const response = await api.post(
        `task/start/${id}`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(" Task started by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot start Task", error);
    }
  }

  //Task Resume
  static async TaskResume(id: string) {
    try {
      const response = await api.post(
        `task/resume/${id}`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      console.log(" Task resumed by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot resume Task", error);
    }
  }

  //Task Pause
  static async TaskPause(id: string, data: any) {
    try {
      const response = await api.patch(`task/pause/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Task paused by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot pause Task", error);
    }
  }

  //Task End
  static async TaskEnd(id: string, data: any) {
    try {
      const response = await api.post(`task/end/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log(" Task ended by ID:", response.data);
      return response.data;
    } catch (error) {
      console.error("cannot end Task", error);
    }
  }

  // Get User Stats
  static async getUsersStats(userId: string) {
    try {
      const response = await api.get(`task/user/stats/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching stats for user ${userId}:`, error);
      throw error;
    }
  }

  // Add Bank Account
  static async AddBankAccount(data: any) {
    try {
      const response = await api.post(`invoice/account`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Bank account added:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error adding bank account:", error);
      throw error;
    }
  }

  // Add Invoice
  static async AddInvoice(data: any) {
    try {
      const response = await api.post(`invoice/create`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Invoice added:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error adding invoice:", error);
      throw error;
    }
  }

  //Get  invoice by client
  static async GetAllInvoiceClient() {
    try {
      const response = await api.get(`invoice/client`);
      console.log("Pending Invoice fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching pending invoice:", error);
      throw error;
    }
  }

  // gET aLL cLIENT iNVOICE
  static async GetAllInvoiceByClient() {
    try {
      const response = await api.get(`invoice/AllInvoices`);
      console.log("All Client Invoice fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching All Client Invoice:", error);
      throw error;
    }
  }

  // Get Invoice
  static async GetInvoiceById(id: string) {
    try {
      const response = await api.get(`invoice/byId/${id}`);
      console.log("Invoice fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching invoice:", error);
      throw error;
    }
  }

  // all Invoice
  static async GetAllInvoice() {
    try {
      const response = await api.get(`invoice/AllInvoices`);
      console.log("Invoice fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching invoice:", error);
      throw error;
    }
  }

  //Get pending invoice by client
  static async GetPendingInvoiceByClient() {
    try {
      const response = await api.get(`invoice/pending/client`);
      console.log("Pending Invoice fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching pending invoice:", error);
      throw error;
    }
  }


  //get bank accounts
  static async GetBankAccounts() {
    try {
      const response = await api.get(`invoice/accounts/all`);
      // console.log("Bank accounts fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching bank accounts:", error);
      throw error;
    }
  }

  //get bank account by ID
  static async GetBankAccountById(id: string) {
    try {
      const response = await api.get(`invoice/account/${id}`);
      console.log("Bank account fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching bank account:", error);
      throw error;
    }
  }

  //Dashboard Data
  static async GetDashboardData() {
    try {
      const response = await api.get(`dashBoardData/`);
      console.log("Dashboard data fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      throw error;
    }
  }

  // upcomping submittal
  static async GetPendingSubmittal() {
    try {
      const response = await api.get(`mileStone/pendingSubmittals`);
      console.log("Upcoming submittal fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching upcoming submittal:", error);
      throw error;
    }
  }

  //upcoming rfi
  static async ClientAdminPendingMilestoneSubmittals() {
    try {
      const response = await api.get(`mileStone/pendingSubmittals/clientAdmin`);
      console.log("Upcoming RFI fetched:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching upcoming RFI:", error);
      throw error;
    }
  }

  // Create Share Link
  static async createShareLink(
    table: string,
    parentId: string | undefined,
    fileId: string | undefined,
    versionId?: string | undefined,
  ) {
    try {
      let mappedTable = table;
      if (table === "rfqResponse" || table === "rFQResponse" || table === "rFQresponse") {
        mappedTable = "rFQResponse";
      }
      const url = versionId
        ? `share/${mappedTable}/${parentId}/versions/${versionId}/${fileId}`
        : `share/${mappedTable}/${parentId}/${fileId}`;
      const response = await api.post(url);
      const data = response.data;
      if (typeof data?.shareUrl === "string") {
        const shareUrl = data.shareUrl.trim();
        const apiBaseUrl = new URL(
          api.defaults.baseURL || window.location.origin,
          window.location.origin,
        );
        const absoluteShareUrl = /^https?:\/\//i.test(shareUrl)
          ? shareUrl
          : shareUrl.startsWith("//")
            ? `${apiBaseUrl.protocol}${shareUrl}`
            : shareUrl.startsWith("/")
              ? new URL(shareUrl, apiBaseUrl.origin).toString()
              : new URL(`${apiBaseUrl.protocol}//${shareUrl}`).toString();

        return { ...data, shareUrl: absoluteShareUrl };
      }
      return data;
    } catch (error) {
      console.error("Error creating share link:", error);
      throw error;
    }
  }

  // ===========================================================
  // DESIGN DRAWINGS SERVICES
  // ===========================================================

  // Create new Design Drawing
  static async CreateDesignDrawing(data: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`designDrawings?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      console.error("Error creating design drawing:", error);
      throw error;
    }
  }

  // Update stage / description of a Design Drawing
  static async UpdateDesignDrawing(id: string, data: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`designDrawings/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      console.error("Error updating design drawing:", error);
      throw error;
    }
  }

  // Get all Design Drawings (Admin)
  static async GetAllDesignDrawings() {
    try {
      const response = await api.get(`designDrawings`);
      return response.data;
    } catch (error) {
      console.error("Error fetching all design drawings:", error);
      throw error;
    }
  }

  // Get Design Drawings by Project ID
  static async GetDesignDrawingsByProjectId(projectId: string) {
    try {
      const response = await api.get(`designDrawings/project/${projectId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching design drawings by project ID:", error);
      throw error;
    }
  }

  // Get a single Design Drawing by ID
  static async GetDesignDrawingById(id: string) {
    try {
      const response = await api.get(`designDrawings/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching design drawing by ID:", error);
      throw error;
    }
  }

  // Delete a Design Drawing
  static async DeleteDesignDrawing(id: string) {
    try {
      const response = await api.delete(`designDrawings/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting design drawing:", error);
      throw error;
    }
  }

  // Get file metadata (from Design Drawing)
  static async GetDesignDrawingFileMetadata(designId: string, fileId: string) {
    try {
      const response = await api.get(
        `designDrawings/${designId}/files/${fileId}`,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching design drawing file metadata:", error);
      throw error;
    }
  }

  // Stream file (from Design Drawing)
  static async ViewDesignDrawingFile(designId: string, fileId: string) {
    try {
      const response = await api.get(
        `designDrawings/viewFile/${designId}/${fileId}`,
      );
      return response.data;
    } catch (error) {
      console.error("Error viewing design drawing file:", error);
      throw error;
    }
  }

  //client dashboard data routes.
  static async DashboardData() {
    try {
      const response = await api.get(`dashBoardData/clientAdmin`);
      console.log("Client Dashboard Data:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      throw error;
    }
  }
  // INVOICE DASHBOARD DATA
  static async InvoiceDashboardData() {
    try {
      const response = await api.get(`invoice/pending/fabricator`);
      console.log("Invoice Dashboard Data:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching invoice dashboard data:", error);
      throw error;
    }
  }
  //dashboard milestone
  static async DashboardMilestone() {
    try {
      const response = await api.get(`milestone/pendingSubmittals/clientAdmin`);
      console.log("Dashboard Milestone Data:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard milestone:", error);
      throw error;
    }
  }
  static async Notifications() {
    try {
      const response = await api.get(`notifications`);
      return response.data;
    } catch (error) {
      console.error("Error fetching notifications:", error);
      throw error;
    }
  }

  static async MarkNotificationAsRead(id: string) {
    try {
      const response = await api.patch(`notifications/read/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error marking notification as read:", error);
      throw error;
    }
  }

  // ==================== MEETINGS API ====================

  // Create a new meeting
  static async CreateMeeting(data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`meetings?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      console.log("Meeting created:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error creating meeting:", error);
      throw error;
    }
  }

  // Record attendance for a meeting
  static async RecordAttendance(data: any) {
    try {
      const response = await api.post(`meetings/attendance`, data);
      console.log("Attendance recorded:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error recording attendance:", error);
      throw error;
    }
  }

  // Get attendance history
  static async GetAttendanceHistory() {
    try {
      const response = await api.get(`meetings/attendance/history`);
      console.log("Attendance history:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching attendance history:", error);
      throw error;
    }
  }

  // Add participants to a meeting
  static async AddMeetingParticipants(data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`meetings/participants?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      console.log("Participants added:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error adding participants:", error);
      throw error;
    }
  }

  // Delete a participant from a meeting
  static async DeleteMeetingParticipant(attendeeId: string) {
    try {
      const response = await api.delete(`meetings/participants/${attendeeId}`);
      console.log("Participant deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error deleting participant:", error);
      throw error;
    }
  }

  // Update a participant in a meeting
  static async UpdateMeetingParticipant(attendeeId: string, data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(
        `meetings/participants/${attendeeId}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`,
        data,
      );
      console.log("Participant updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error updating participant:", error);
      throw error;
    }
  }

  // Get meeting status count
  static async GetMeetingStatusCount() {
    try {
      const response = await api.get(`meetings/status/count`);
      console.log("Meeting status count:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching meeting status count:", error);
      throw error;
    }
  }

  // Get current user's meetings
  static async GetMyMeetings() {
    try {
      const response = await api.get(`meetings/user/me`);
      console.log("My meetings:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching my meetings:", error);
      throw error;
    }
  }

  // Get current user's past meetings
  static async GetMyPastMeetings() {
    try {
      const response = await api.get(`meetings/user/me/past`);
      console.log("My past meetings:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching my past meetings:", error);
      throw error;
    }
  }

  // Get current user's upcoming meetings
  static async GetMyUpcomingMeetings() {
    try {
      const response = await api.get(`meetings/user/me/upcoming`);
      console.log("My upcoming meetings:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching my upcoming meetings:", error);
      throw error;
    }
  }

  // View a file from a meeting
  static async ViewMeetingFile(meetingId: string, fileId: string) {
    try {
      const response = await api.get(
        `meetings/viewFile/${meetingId}/${fileId}`,
      );
      console.log("Meeting file:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error viewing meeting file:", error);
      throw error;
    }
  }

  // Delete a meeting by ID
  static async DeleteMeeting(id: string) {
    try {
      const response = await api.delete(`meetings/${id}`);
      console.log("Meeting deleted:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error deleting meeting:", error);
      throw error;
    }
  }

  // Get a meeting by ID
  static async GetMeetingById(id: string) {
    try {
      const response = await api.get(`meetings/${id}`);
      console.log("Meeting details:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching meeting by ID:", error);
      throw error;
    }
  }

  // Update a meeting by ID
  static async UpdateMeeting(id: string, data: any) {
    try {
      const response = await api.put(`meetings/${id}`, data);
      console.log("Meeting updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error updating meeting:", error);
      throw error;
    }
  }

  // Update meeting status
  static async UpdateMeetingStatus(id: string, data: any) {
    try {
      const response = await api.patch(`meetings/${id}/status`, data);
      console.log("Meeting status updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error updating meeting status:", error);
      throw error;
    }
  }

  // Get meeting summary
  static async GetMeetingSummary(id: string) {
    try {
      const response = await api.get(`meetings/${id}/summary`);
      console.log("Meeting summary:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching meeting summary:", error);
      throw error;
    }
  }

  // Get attendance for a specific meeting
  static async GetMeetingAttendance(meetingId: string) {
    try {
      const response = await api.get(`meetings/${meetingId}/attendance`);
      console.log("Meeting attendance:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching meeting attendance:", error);
      throw error;
    }
  }

  // Get a specific file from a meeting
  static async GetMeetingFileById(meetingId: string, fileId: string) {
    try {
      const response = await api.get(`meetings/${meetingId}/files/${fileId}`);
      console.log("Meeting file:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching meeting file:", error);
      throw error;
    }
  }

  // Update RSVP for a meeting
  static async UpdateMeetingRSVP(meetingId: string, data: any) {
    try {
      const response = await api.patch(`meetings/${meetingId}/rsvp`, data);
      console.log("RSVP updated:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error updating RSVP:", error);
      throw error;
    }
  }
  //sales dashboard
  static async SalesDashboard() {
    try {
      const response = await api.get(`dashBoardData/sales`);
      return response.data;
    } catch (error) {
      console.error("Error fetching sales dashboard:", error);
      throw error;
    }
  }

  //===========================================

  //Get Admin analytics for manager dashboard
  static async GetAdminAnalyticsForManagerDashboard(data: {
    projectId?: string;
    managerId?: string;
  }) {
    try {
      const response = await api.post(
        `analytics/scores/admin/analytics/manager/dashboard`,
        data,
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error fetching admin analytics for manager dashboard:",
        error,
      );
      throw error;
    }
  }

  //Get Admin MEAS analytics trendline
  static async GetAdminMEASAnalyticsTrendline(data?: {
    projectId?: string;
    managerId?: string;
  }) {
    try {
      const response = await api.post(
        `analytics/scores/admin/analytics/meas/trendline`,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching admin meas analytics trendline:", error);
      throw error;
    }
  }

  // Get Employee EPS
  static async GetEmployeeEPS(data: {
    employeeId: string;
    year: number;
    month: number;
  }) {
    try {
      const response = await api.post(
        `analytics/scores/admin/analytics/employee/eps`,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching employee EPS:", error);
      throw error;
    }
  }

  // Get Manager Bias
  static async GetManagerBias(data: { managerId: string; projectId: string }) {
    try {
      const response = await api.post(`analytics/scores/manager/bias`, data);
      return response.data;
    } catch (error) {
      console.error("Error fetching manager bias:", error);
      throw error;
    }
  }

  // Run Meas Manually
  static async RunMeasManually(data: { managerId: string; projectId: string }) {
    try {
      const response = await api.post(
        `analytics/scores/meas/run-manually`,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Error running meas manually:", error);
      throw error;
    }
  }

  // Run Meas Monthly
  static async RunMeasMonthly(data: { managerId: string; projectId: string }) {
    try {
      const response = await api.post(
        `analytics/scores/meas/run-monthly`,
        data,
      );
      return response.data;
    } catch (error) {
      console.error("Error running meas monthly:", error);
      throw error;
    }
  }
  //team meeting notes
  static async AddTeamMeetingNotes(formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`teamMeetingNotes?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);
      return response.data;
    } catch (error) {
      console.error("Error fetching team meeting notes:", error);
      throw error;
    }
  }

  static async GetTeamMeetingNotesAll() {
    try {
      const response = await api.get(`teamMeetingNotes`);
      return response;
    } catch (error) {
      console.error("Error fetching team meeting notes:", error);
      throw error;
    }
  }

  static async GetTeamMeetingNotesByProjectId(projectId: string) {
    try {
      const response = await api.get(`teamMeetingNotes/project/${projectId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching team meeting notes by projectId:", error);
      throw error;
    }
  }
  static async GetTeamMeetingNotesById(id: string) {
    try {
      const response = await api.get(`teamMeetingNotes/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching team meeting notes:", error);
      throw error;
    }
  }
  static async UpdateTeamMeetingNotes(id: string, data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`teamMeetingNotes/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating team meeting notes:", error);
      throw error;
    }
  }
  static async DeleteTeamMeetingNotes(id: string) {
    try {
      const response = await api.delete(`teamMeetingNotes/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting team meeting notes:", error);
      throw error;
    }
  }
  static async ViewFileNotesTeamMeeting(noteId: string, fileId: string) {
    try {
      const response = await api.get(`teamMeetingNotes/viewFile/${noteId}/${fileId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching file notes:", error);
      throw error;
    }
  }
  //team meeting respoense routes
  static async AddTeamMeetingResponse(notesId: string, formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`teamMeetingNotes/${notesId}/responses?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData);
      return response.data;
    } catch (error) {
      console.error("Error fetching team meeting response:", error);
      throw error;
    }
  }

  static async Getallrepliesforanote(noteId: string) {
    try {
      const response = await api.get(`teamMeetingNotes/${noteId}/responses`);
      return response.data;
    } catch (error) {
      console.error("Error fetching response for note:", error);
      throw error;
    }
  }
  static async GetallrepliesforanoteByid(id: string) {
    try {
      const response = await api.get(`teamMeetingNotes/responses/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching team meeting response:", error);
      throw error;
    }
  }
  static async UpdateTeamMeetingResponse(id: string, data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`teamMeetingNotes/responses/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating team meeting response:", error);
      throw error;
    }
  }
  static async DeleteTeamMeetingResponse(id: string) {
    try {
      const response = await api.delete(`teamMeetingNotes/responses/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting team meeting response:", error);
      throw error;
    }
  }
  static async ViewFileNotesTeamMeetingResponse(noteId: string, fileId: string) {
    try {
      const response = await api.get(`teamMeetingNotes/responses/viewFile/${noteId}/${fileId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching file notes:", error);
      throw error;
    }
  }


  //client dashboard routes

  static async GetClientDashboardData() {
    try {
      console.log('Fetching client dashboard data...');
      const response = await api.get(`/dashBoardData/client`)
      console.log('Client dashboard data fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client dashboard data:', error)
      throw error
    }
  }

  // get dashboard data for connection designer
  static async GetConnectionDesignerAdminDashboardData() {
    try {
      const response = await api.get(`/dashBoardData/connectionDesignerAdmin`)
      console.log('Connection designer dashboard data fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching connection designer dashboard data:', error)
      throw error
    }
  }

  static async GetClientSubmittals() {
    try {
      console.log('Fetching client submittals...');
      const response = await api.get(`/submittal/pending/client`)
      console.log('Client submittals fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client submittals:', error)
      throw error
    }
  }
  static async GetClientRFI() {
    try {
      console.log('Fetching client rfi...');
      const response = await api.get(`/rfi/pending/client`)
      console.log('Client rfi fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client rfi:', error)
      throw error
    }
  }
  static async GetClientCO() {
    try {
      console.log('Fetching client co...');
      const response = await api.get(`/changeOrder/pending/client`)
      console.log('Client co fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client co:', error)
      throw error
    }
  }
  static async GetClientPendingRFQ() {
    try {
      console.log('Fetching client rfq...');
      const response = await api.get(`/rfq/pending/client`)
      console.log('Client rfq fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client rfq:', error)
      throw error
    }
  }

  static async GetClientMilestone() {
    try {
      console.log('Fetching client milestone...');
      const response = await api.get(`/milestone/pendingSubmittals/client`)
      console.log('Client milestone fetched successfully:', response.data);
      return response.data
    } catch (error) {
      console.error('Error fetching client milestone:', error)
      throw error
    }
  }

  // Project Progress Report Endpoints
  static async createProjectProgressReport(data: any) {
    try {
      const response = await api.post('projectProgressReport', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating project progress report:', error);
      throw error;
    }
  }

  static async getAllProjectProgressReports() {
    try {
      const response = await api.get('projectProgressReport');
      return response.data;
    } catch (error) {
      console.error('Error fetching all project progress reports:', error);
      throw error;
    }
  }

  static async getProjectProgressReportsByProjectId(projectId: string) {
    try {
      const response = await api.get(`projectProgressReport/project/${projectId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching progress reports by project ID:', error);
      throw error;
    }
  }

  static async getProjectProgressReportById(id: string) {
    try {
      const response = await api.get(`projectProgressReport/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching project progress report by ID:', error);
      throw error;
    }
  }

  static async updateProjectProgressReport(id: string, data: any) {
    try {
      const response = await api.patch(`projectProgressReport/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating project progress report:', error);
      throw error;
    }
  }

  static async deleteProjectProgressReport(id: string) {
    try {
      const response = await api.delete(`projectProgressReport/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting project progress report:', error);
      throw error;
    }
  }

  static async createProjectProgressReportResponse(data: any) {
    try {
      const response = await api.post('projectProgressReport/response', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating project progress report response:', error);
      throw error;
    }
  }

  static async getProjectProgressReportResponseById(id: string) {
    try {
      const response = await api.get(`projectProgressReport/response/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching progress report response by ID:', error);
      throw error;
    }
  }

  static async updateProjectProgressReportResponse(id: string, data: any) {
    try {
      const response = await api.patch(`projectProgressReport/response/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating progress report response:', error);
      throw error;
    }
  }

  static async deleteProjectProgressReportResponse(id: string) {
    try {
      const response = await api.delete(`projectProgressReport/response/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting progress report response:', error);
      throw error;
    }
  }

  static async getResponsesByReportId(reportId: string) {
    try {
      const response = await api.get(`projectProgressReport/report/${reportId}/responses`);
      return response.data;
    } catch (error) {
      console.error('Error fetching responses by report ID:', error);
      throw error;
    }
  }

  // Coordination Drawing Endpoints
  static async createCoordinationDrawing(data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`coordinationDrawing?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating coordination drawing:', error);
      throw error;
    }
  }

  static async getAllCoordinationDrawings() {
    try {
      const response = await api.get('coordinationDrawing');
      return response.data;
    } catch (error) {
      console.error('Error fetching all coordination drawings:', error);
      throw error;
    }
  }

  static async getCoordinationDrawingsByProjectId(projectId: string) {
    try {
      const response = await api.get(`coordinationDrawing/project/${projectId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching coordination drawings by project ID:', error);
      throw error;
    }
  }

  static async getCoordinationDrawingById(id: string) {
    try {
      const response = await api.get(`coordinationDrawing/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching coordination drawing by ID:', error);
      throw error;
    }
  }

  static async updateCoordinationDrawing(id: string, data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.patch(`coordinationDrawing/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating coordination drawing:', error);
      throw error;
    }
  }

  static async deleteCoordinationDrawing(id: string) {
    try {
      const response = await api.delete(`coordinationDrawing/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting coordination drawing:', error);
      throw error;
    }
  }

  static async createCoordinationDrawingResponse(data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.post(`coordinationDrawing/response?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating coordination drawing response:', error);
      throw error;
    }
  }

  static async getCoordinationDrawingResponseById(id: string) {
    try {
      const response = await api.get(`coordinationDrawing/response/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching drawing response by ID:', error);
      throw error;
    }
  }

  static async updateCoordinationDrawingResponse(id: string, data: any, fabricatorName: string, projectName: string) {
    try {
      const response = await api.patch(`coordinationDrawing/response/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating drawing response:', error);
      throw error;
    }
  }

  static async deleteCoordinationDrawingResponse(id: string) {
    try {
      const response = await api.delete(`coordinationDrawing/response/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting drawing response:', error);
      throw error;
    }
  }

  static async getResponsesByDrawingId(drawingId: string) {
    try {
      const response = await api.get(`coordinationDrawing/drawing/${drawingId}/responses`);
      return response.data;
    } catch (error) {
      console.error('Error fetching responses by drawing ID:', error);
      throw error;
    }
  }

  // All invoice for Fabricator :

  static async getFabricatorAllInvoice() {
    try {
      const response = await api.get('invoice/fabricators/me');
      return response.data;
    } catch (error) {
      console.error('Error fetching all invoices for fabricator:', error);
      throw error;
    }
  }

  // Add Invoice (with File support)
  static async AddInvoiceWithFile(formData: FormData) {
    try {
      const response = await api.post('invoice', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error adding invoice with file:', error);
      throw error;
    }
  }

 // Invoice Wire Transfers Services
  // Create a new wire transfer
  static async CreateInvoiceWireTransfer(data: any) {
    try {
      const isFormData = data instanceof FormData;
      const response = await api.post(`invoiceWireTransfer/create`, data, {
        headers: {
          'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
        }
      });
      console.log('Wire transfer created:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error creating wire transfer:', error);
      throw error;
    }
  }

  // Get all wire transfers
  static async GetAllInvoiceWireTransfers() {
    try {
      const response = await api.get(`invoiceWireTransfer/all`);
      console.log('Wire transfers fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching wire transfers:', error);
      throw error;
    }
  }

  // Get wire transfers by invoice ID
  static async GetWireTransfersByInvoiceId(invoiceId: string) {
    try {
      const response = await api.get(`invoiceWireTransfer/byInvoiceId/${invoiceId}`);
      console.log('Wire transfers by invoice ID fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching wire transfers by invoice ID:', error);
      throw error;
    }
  }

  // Get all wire transfers created by the logged-in user
  static async GetMyWireTransfers() {
    try {
      const response = await api.get(`invoiceWireTransfer/my-transfers`);
      console.log('My wire transfers fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching my wire transfers:', error);
      throw error;
    }
  }

  // Get wire transfer by ID
  static async GetWireTransferById(id: string) {
    try {
      const response = await api.get(`invoiceWireTransfer/byId/${id}`);
      console.log('Wire transfer by ID fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching wire transfer by ID:', error);
      throw error;
    }
  }

  // Update wire transfer
  static async UpdateWireTransfer(id: string, data: any) {
    try {
      const isFormData = data instanceof FormData;
      const response = await api.patch(`invoiceWireTransfer/${id}`, data, {
        headers: {
          'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
        }
      });
      console.log('Wire transfer updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error updating wire transfer:', error);
      throw error;
    }
  }

  // Delete wire transfer
  static async DeleteWireTransfer(id: string) {
    try {
      const response = await api.delete(`invoiceWireTransfer/${id}`);
      console.log('Wire transfer deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error deleting wire transfer:', error);
      throw error;
    }
  }

  // BFA (Back from Approval) API methods
  static async AddBFA(formData: FormData, fabricatorName: string, projectName: string) {
    const response = await api.post(`bfa?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  }

  static async GetAllBFA() {
    try {
      const response = await api.get(`bfa`);
      return response.data;
    } catch (error) {
      console.error('Cannot find BFAs', error);
      throw error;
    }
  }

  static async GetBFAById(id: string) {
    try {
      const response = await api.get(`bfa/${id}`);
      return response.data;
    } catch (error) {
      console.error('Cannot find BFA by ID', error);
      throw error;
    }
  }

  static async UpdateBFA(id: string, formData: FormData, fabricatorName: string, projectName: string) {
    try {
      const response = await api.put(`bfa/${id}?fabricatorName=${encodeURIComponent(fabricatorName)}&projectName=${encodeURIComponent(projectName)}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Cannot update BFA', error);
      throw error;
    }
  }

  static async DeleteBFA(id: string) {
    try {
      const response = await api.delete(`bfa/${id}`);
      return response.data;
    } catch (error) {
      console.error('Cannot delete BFA', error);
      throw error;
    }
  }

  static async GetBFABySubmittalId(submittalId: string) {
    try {
      const response = await api.get(`bfa/submittal/${submittalId}`);
      return response.data;
    } catch (error) {
      console.error('Cannot find BFA by Submittal ID', error);
      throw error;
    }
  }

  static GetBFAFileViewUrl(bfaId: string, versionId: string, fileId: string) {
    const baseURL = api.defaults.baseURL || '';
    return `${baseURL}bfa/viewFile/${bfaId}/${versionId}/${fileId}`;
  }

  static async _request<T>(
    requestPromise: Promise<{ data: T }>,
    errorMessage: string,
  ): Promise<T> {
    try {
      const response = await requestPromise;
      return response.data;
    } catch (error) {
      console.error(errorMessage, error);
      throw error;
    }
  }

  static async createProposalLink(
    rfqId: string,
    data: Record<string, unknown> = {},
  ) {
    return Service._request(
      api.post(`rfq/${encodeURIComponent(rfqId)}/proposal-links`, data, {
        headers: { "Content-Type": "application/json" },
      }),
      "Error creating proposal share link:",
    );
  }

  static async addProposal(
    rfqIdOrData: string | Record<string, unknown>,
    dataOrRfqId: Record<string, unknown> | string = {},
  ) {
    const payloadFirst =
      typeof rfqIdOrData === "object" && rfqIdOrData !== null;
    const rfqId = payloadFirst ? dataOrRfqId : rfqIdOrData;
    const data = payloadFirst
      ? rfqIdOrData
      : typeof dataOrRfqId === "object"
        ? dataOrRfqId
        : {};

    if (typeof rfqId !== "string" || !rfqId) {
      throw new Error("An RFQ ID is required to create a proposal link.");
    }
    return Service.createProposalLink(rfqId, data);
  }

  static async getProposalLinks(rfqId: string) {
    return Service._request(
      api.get(`rfq/${encodeURIComponent(rfqId)}/proposal-links`),
      "Error fetching proposal share links:",
    );
  }

  static async getPublicProposal(token: string) {
    return Service._request(
      api.get(`public/proposals/${encodeURIComponent(token)}`),
      "Error fetching public proposal preview:",
    );
  }

  static async viewPublicProposalFile(token: string) {
    return Service._request(
      api.get(`public/proposals/${encodeURIComponent(token)}/file`, {
        responseType: "blob",
      }),
      "Error streaming public proposal file:",
    );
  }

  static async downloadPublicProposalFile(token: string) {
    return Service._request(
      api.get(`public/proposals/${encodeURIComponent(token)}/download`, {
        responseType: "blob",
      }),
      "Error downloading public proposal file:",
    );
  }

  static async signPublicProposal(
    token: string,
    data: Record<string, unknown> = {},
  ) {
    return Service._request(
      api.post(`public/proposals/${encodeURIComponent(token)}/sign`, data, {
        headers: { "Content-Type": "application/json" },
      }),
      "Error signing public proposal:",
    );
  }

  static async declinePublicProposal(
    token: string,
    data: Record<string, unknown> = {},
  ) {
    return Service._request(
      api.post(`public/proposals/${encodeURIComponent(token)}/decline`, data, {
        headers: { "Content-Type": "application/json" },
      }),
      "Error declining public proposal:",
    );
  }

  static async requestProposalSigningPermission(
    token: string,
    data: Record<string, unknown> = {},
  ) {
    return Service._request(
      api.post(
        `public/proposals/${encodeURIComponent(token)}/permission-tickets`,
        data,
        { headers: { "Content-Type": "application/json" } },
      ),
      "Error requesting proposal signing permission:",
    );
  }

  static async getProposalPermissionTickets(
    params: Record<string, string | number | boolean> = {},
  ) {
    return Service._request(
      api.get("permission-tickets", { params }),
      "Error fetching proposal signing permission tickets:",
    );
  }

  static async reviewProposalPermissionTicket(
    ticketId: string,
    data: Record<string, unknown> = {},
  ) {
    return Service._request(
      api.patch(
        `permission-tickets/${encodeURIComponent(ticketId)}`,
        data,
        { headers: { "Content-Type": "application/json" } },
      ),
      "Error reviewing proposal signing permission ticket:",
    );
  }

}
export default Service;
