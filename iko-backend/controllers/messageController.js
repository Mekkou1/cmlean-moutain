const messageModel = require('../models/messageModel')

exports.sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation des champs requis
    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Tous les champs sont requis (nom, email, message)'
      })
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Adresse email invalide'
      })
    }

    // Validation de la longueur du message
    if (message.length < 10) {
      return res.status(400).json({
        error: 'Le message doit contenir au moins 10 caractères'
      })
    }

    // Sanitisation basique (suppression des balises HTML)
    const sanitizedMessage = message.replace(/<[^>]*>/g, '').trim()
    const sanitizedName = name.replace(/<[^>]*>/g, '').trim()

    // Création du message
    const messageId = await messageModel.create({
      name: sanitizedName,
      email: email.toLowerCase().trim(),
      message: sanitizedMessage,
      status: 'unread'
    })

    res.status(201).json({
      message: 'Message envoyé avec succès',
      messageId: messageId
    })

  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error)
    res.status(500).json({
      error: 'Erreur lors de l\'envoi du message'
    })
  }
}

exports.getMessages = async (req, res) => {
  try {
    const messages = await messageModel.findAll()
    res.json(messages)
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error)
    res.status(500).json({
      error: 'Erreur lors de la récupération des messages'
    })
  }
}

exports.updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!['unread', 'read', 'replied'].includes(status)) {
      return res.status(400).json({
        error: 'Statut invalide'
      })
    }

    await messageModel.updateStatus(id, status)
    res.json({
      message: 'Statut du message mis à jour'
    })

  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error)
    res.status(500).json({
      error: 'Erreur lors de la mise à jour du statut'
    })
  }
}

exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params
    await messageModel.delete(id)
    res.json({
      message: 'Message supprimé avec succès'
    })
  } catch (error) {
    console.error('Erreur lors de la suppression du message:', error)
    res.status(500).json({
      error: 'Erreur lors de la suppression du message'
    })
  }
}
