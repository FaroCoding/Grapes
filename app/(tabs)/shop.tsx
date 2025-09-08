import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Données des filtres
const COULEURS = ['Rouge', 'Rosé', 'Blanc'];
const REGIONS = [
  'Bordeaux', 'Bourgogne', 'Alsace', 'Champagne', 'Loire', 
  'Rhône', 'Provence', 'Languedoc-Roussillon', 'Sud-Ouest', 
  'Beaujolais', 'Jura', 'Savoie', 'Corse'
];

const CLASSIFICATIONS = {
  'Bordeaux': ['AOC Bordeaux', 'AOC Médoc', 'AOC Saint-Émilion', 'AOC Pomerol', 'AOC Sauternes'],
  'Bourgogne': ['Village', 'Premier Cru', 'Grand Cru', 'AOC Bourgogne'],
  'Alsace': ['AOC Alsace', 'AOC Alsace Grand Cru', 'AOC Crémant d\'Alsace'],
  'Champagne': ['Champagne', 'Champagne Grand Cru', 'Champagne Premier Cru'],
  'Loire': ['AOC Sancerre', 'AOC Muscadet', 'AOC Chinon', 'AOC Vouvray'],
  'Rhône': ['AOC Côtes du Rhône', 'AOC Châteauneuf-du-Pape', 'AOC Hermitage'],
  'Provence': ['AOC Côtes de Provence', 'AOC Bandol', 'AOC Cassis'],
  'Languedoc-Roussillon': ['AOC Languedoc', 'AOC Corbières', 'AOC Minervois'],
  'Sud-Ouest': ['AOC Cahors', 'AOC Madiran', 'AOC Jurançon'],
  'Beaujolais': ['AOC Beaujolais', 'AOC Beaujolais-Villages', 'AOC Morgon'],
  'Jura': ['AOC Arbois', 'AOC Château-Chalon', 'AOC Côtes du Jura'],
  'Savoie': ['AOC Savoie', 'AOC Seyssel'],
  'Corse': ['AOC Corse', 'AOC Patrimonio']
};

export default function ShopScreen() {
  const [searchText, setSearchText] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    couleur: '',
    region: '',
    classification: '',
    prixMin: 0,
    prixMax: 1000,
  });
  const [cartItems, setCartItems] = useState(2);
  const [modalVisible, setModalVisible] = useState('');
  const [tempSelection, setTempSelection] = useState('');

  const openModal = (filterType: string) => {
    setModalVisible(filterType);
    setTempSelection(selectedFilters[filterType as keyof typeof selectedFilters] as string);
  };

  const closeModal = () => {
    setModalVisible('');
    setTempSelection('');
  };

  const confirmSelection = () => {
    if (modalVisible === 'couleur') {
      setSelectedFilters(prev => ({ ...prev, couleur: tempSelection }));
    } else if (modalVisible === 'region') {
      setSelectedFilters(prev => ({ 
        ...prev, 
        region: tempSelection,
        classification: '' // Reset classification when region changes
      }));
    } else if (modalVisible === 'classification') {
      setSelectedFilters(prev => ({ ...prev, classification: tempSelection }));
    }
    closeModal();
  };

  const handleSearch = () => {
    // TODO: Implémenter la logique de recherche
    console.log("Recherche:", searchText, "Filtres:", selectedFilters);
  };

  const handleCheckout = () => {
    // TODO: Implémenter la logique de checkout
    console.log("Passer à l'achat");
  };

  const getFilterData = () => {
    switch (modalVisible) {
      case 'couleur':
        return COULEURS;
      case 'region':
        return REGIONS;
      case 'classification':
        return selectedFilters.region ? CLASSIFICATIONS[selectedFilters.region as keyof typeof CLASSIFICATIONS] || [] : [];
      default:
        return [];
    }
  };

  const renderFilterButton = (filterType: string, label: string) => {
    const hasSelection = selectedFilters[filterType as keyof typeof selectedFilters];
    return (
      <TouchableOpacity
        style={[
          styles.filterButton,
          hasSelection ? styles.filterButtonActive : null
        ]}
        onPress={() => openModal(filterType)}
      >
        <Text style={[
          styles.filterButtonText,
          hasSelection ? styles.filterButtonTextActive : null
        ]}>
          {label}
        </Text>
        {hasSelection && (
          <Text style={styles.filterButtonSubtext}>
            {String(hasSelection)}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Barre de recherche */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un vin..."
            placeholderTextColor="#888"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Filtres */}
        <View style={styles.filtersContainer}>
          <Text style={styles.filtersTitle}>Filtres</Text>
          <View style={styles.filtersRow}>
            {renderFilterButton('couleur', 'Couleur')}
            {renderFilterButton('region', 'Région')}
            {renderFilterButton('classification', 'Classification')}
          </View>

          {/* Sélecteur Prix */}
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>
              Prix : {selectedFilters.prixMin}€ - {selectedFilters.prixMax}€
            </Text>
            <View style={styles.priceButtonsContainer}>
              <TouchableOpacity
                style={[
                  styles.priceButton,
                  selectedFilters.prixMax <= 10 && styles.priceButtonActive
                ]}
                onPress={() => setSelectedFilters(prev => ({ ...prev, prixMax: 10 }))}
              >
                <Text style={[
                  styles.priceButtonText,
                  selectedFilters.prixMax <= 100 && styles.priceButtonTextActive
                ]}>
                  -10€
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.priceButton,
                  selectedFilters.prixMax > 10 && selectedFilters.prixMax <= 20 && styles.priceButtonActive
                ]}
                onPress={() => setSelectedFilters(prev => ({ ...prev, prixMax: 20 }))}
              >
                <Text style={[
                  styles.priceButtonText,
                  selectedFilters.prixMax > 10 && selectedFilters.prixMax <= 20 && styles.priceButtonTextActive
                ]}>
                  10-20€
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.priceButton,
                  selectedFilters.prixMax > 20 && selectedFilters.prixMax <= 40 && styles.priceButtonActive
                ]}
                onPress={() => setSelectedFilters(prev => ({ ...prev, prixMax: 40 }))}
              >
                <Text style={[
                  styles.priceButtonText,
                  selectedFilters.prixMax > 20 && selectedFilters.prixMax <= 40 && styles.priceButtonTextActive
                ]}>
                  20-40€
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.priceButton,
                  selectedFilters.prixMax > 40 && styles.priceButtonActive
                ]}
                onPress={() => setSelectedFilters(prev => ({ ...prev, prixMax: 100 }))}
              >
                <Text style={[
                  styles.priceButtonText,
                  selectedFilters.prixMax > 40 && styles.priceButtonTextActive
                ]}>
                  100€+
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bouton Rechercher */}
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Rechercher</Text>
          </TouchableOpacity>
        </View>

        {/* Espace pour le contenu principal */}
        <View style={styles.contentPlaceholder}>
          <Text style={styles.placeholderText}>
            Les résultats de recherche apparaîtront ici
          </Text>
        </View>
      </ScrollView>

      {/* Encart Panier en bas - fixé au-dessus de la tab bar */}
      <View style={styles.cartContainer}>
        <View style={styles.cartInfo}>
          <Text style={styles.cartText}>Panier : {cartItems} article{cartItems > 1 ? 's' : ''}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Passer à l'achat</Text>
        </TouchableOpacity>
      </View>

      {/* Modal pour les sélecteurs */}
      <Modal
        visible={modalVisible !== ''}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalVisible === 'couleur' && 'Choisir une couleur'}
                {modalVisible === 'region' && 'Choisir une région'}
                {modalVisible === 'classification' && 'Choisir une classification'}
              </Text>
              <TouchableOpacity onPress={closeModal} style={styles.modalCloseButton}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={getFilterData()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.modalItem,
                    tempSelection === item && styles.modalItemSelected
                  ]}
                  onPress={() => setTempSelection(item)}
                >
                  <Text style={[
                    styles.modalItemText,
                    tempSelection === item && styles.modalItemTextSelected
                  ]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
              style={styles.modalList}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={closeModal}>
                <Text style={styles.modalCancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmButton} onPress={confirmSelection}>
                <Text style={styles.modalConfirmText}>Confirmer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#292929", // Même fond sombre que index.tsx
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Espace pour le panier fixe
  },
  searchContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  searchInput: {
    backgroundColor: "#3a3a3a",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#555",
  },
  filtersContainer: {
    marginBottom: 30,
  },
  filtersTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
    textAlign: "center",
  },
  filtersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    flexWrap: "wrap",
    gap: 10,
  },
  filterButton: {
    backgroundColor: "#3a3a3a",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#555",
    minWidth: 100,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 2,
  },
  filterButtonActive: {
    backgroundColor: "#8B4513", // Couleur terre pour les vins
    borderColor: "#A0522D",
  },
  filterButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  filterButtonTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },
  filterButtonSubtext: {
    color: "#fff",
    fontSize: 12,
    marginTop: 2,
    opacity: 0.8,
  },
  priceContainer: {
    marginBottom: 20,
  },
  priceLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 15,
  },
  priceButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
  },
  priceButton: {
    backgroundColor: "#3a3a3a",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#555",
    flex: 1,
    minWidth: 70,
    alignItems: "center",
  },
  priceButtonActive: {
    backgroundColor: "#8B4513",
    borderColor: "#A0522D",
  },
  priceButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
  priceButtonTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },
  searchButton: {
    backgroundColor: "#8B4513",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  contentPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
    minHeight: 200,
  },
  placeholderText: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
    fontStyle: "italic",
  },
  cartContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#3a3a3a",
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 25, // Espace pour la tab bar
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#555",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cartInfo: {
    flex: 1,
  },
  cartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  checkoutButton: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  // Styles pour les modals
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#3a3a3a",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.7,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#555",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  modalCloseButton: {
    padding: 5,
  },
  modalCloseText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  modalList: {
    maxHeight: 300,
  },
  modalItem: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#555",
  },
  modalItemSelected: {
    backgroundColor: "#8B4513",
  },
  modalItemText: {
    color: "#fff",
    fontSize: 16,
  },
  modalItemTextSelected: {
    fontWeight: "bold",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 15,
    gap: 15,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: "#555",
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: "center",
  },
  modalCancelText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  modalConfirmButton: {
    flex: 1,
    backgroundColor: "#8B4513",
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: "center",
  },
  modalConfirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
