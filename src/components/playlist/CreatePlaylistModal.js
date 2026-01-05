// src/components/playlist/CreatePlaylistModal.js
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomInput from '../common/CustomInput';
import CustomButton from '../common/CustomButton';
import { COLORS, SPACING, BORDER_RADIUS } from '../../utils/constants';

const CreatePlaylistModal = ({ visible, onClose, onCreate, loading = false }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    const handleCreate = () => {
        if (!name.trim()) {
            setError('El nombre es requerido');
            return;
        }

        onCreate({ name: name.trim(), description: description.trim() });
        handleClose();
    };

    const handleClose = () => {
        setName('');
        setDescription('');
        setError('');
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.overlay}
            >
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={handleClose}
                />

                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Nueva Playlist</Text>
                        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={COLORS.text} />
                        </TouchableOpacity>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <CustomInput
                            label="Nombre"
                            value={name}
                            onChangeText={(text) => {
                                setName(text);
                                if (error) setError('');
                            }}
                            placeholder="Mi Playlist"
                            error={error}
                            autoFocus
                        />

                        <CustomInput
                            label="Descripción (opcional)"
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Agrega una descripción..."
                            multiline
                            numberOfLines={3}
                        />

                        <CustomButton
                            title="Crear Playlist"
                            onPress={handleCreate}
                            loading={loading}
                            style={styles.createButton}
                        />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    container: {
        width: '90%',
        maxWidth: 400,
        backgroundColor: COLORS.backgroundElevated,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.xl,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    closeButton: {
        padding: SPACING.xs,
    },
    form: {
        marginTop: SPACING.md,
    },
    createButton: {
        marginTop: SPACING.lg,
    },
});

export default CreatePlaylistModal;