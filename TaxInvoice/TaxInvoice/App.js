import { createDrawerNavigator } from "@react-navigation/drawer";

import TaxGroupScreen from "./screens/TaxGroupScreen";
import ProductScreen from "./screens/ProductScreen";
import InvoiceScreen from "./screens/InvoiceScreen";
import TaxesScreen from "./screens/TaxesScreen";
import { NavigationContainer } from "@react-navigation/native";

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Taxes" component={TaxesScreen} />
        <Drawer.Screen name="TaxGroups" component={TaxGroupScreen} />
        <Drawer.Screen name="Products" component={ProductScreen} />
        <Drawer.Screen name="Invoices" component={InvoiceScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
