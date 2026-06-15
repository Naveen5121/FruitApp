import { StyleSheet } from "react-native";


export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EFE7",
    paddingHorizontal: 16,
    paddingTop: 50,
  },

  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: "center",
    height: 45,
    marginTop:20,
  },

  searchInput: {
    marginLeft: 8,
    flex: 1,
  },

  topSection: {
  marginTop: 16,
  
},

  tabContainer: {
    marginTop: 10,
  },

  tabText: {
    marginRight: 20,
    fontSize: 15,
    color: "#888",
  },
  smallGap: {
  height: 20, // 👈 change to 6, 8, 12 based on preference
},

  activeTab: {
    color: "#000",
    borderBottomWidth: 2,
    borderColor: "#000",
    paddingBottom: 5,
  },

  filterContainer: {
    marginTop: 20,
  },

  filterButton: {
  backgroundColor: "#E6E6E6",
  paddingHorizontal: 16,
  height: 36,                 // 🔥 fixed height
  borderRadius: 25,
  marginRight: 10,
  justifyContent: "center",
},



  filterActive: {
    backgroundColor: "#1b5e20",
  },

  filterText: {
    color: "#333",
    fontSize: 13,
  },

  filterTextActive: {
    color: "#fff",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    marginTop: 20,
    width: "48%",
    elevation: 3,
  },

  cardImage: {
    width: "100%",
    height: 110,
    borderRadius: 15,
  },

  weight: {
    marginTop: 8,
    fontSize: 12,
    color: "#666",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },

  desc: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
  },

  oldPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },

  addButton: {
    backgroundColor: "#E8F5E9",
    padding: 8,
    borderRadius: 20,
  },
});