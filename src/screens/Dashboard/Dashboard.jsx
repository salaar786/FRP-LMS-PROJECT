import { Box, Typography, Grid, Card, CardContent, CardMedia, CardActionArea, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const navigate = useNavigate();
  const theme = useTheme();

  const cards = [
    {
      title: 'Students',
      path: '/students/list',
      image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8A2NMJ4_uQ5Ypm52Q8RDjTkvrTkMp9hTsbw&s',
      description: 'View and manage student records.',

    },
    {
      title: 'Teachers',
      path: '/teachers/list',
      image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLCJHUIX1dKVSeGuyXRgy6xFwD2ttALEOyFQ&s',
      description: 'View and manage teacher records.',
    },
    {
      title: 'Subjects',
      path: '/subjects/list',
      image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4fMM1kJ4S7DMKHrwz6jmZzprIYtIno_h-WA&s',
      description: 'View and manage subject records.',
    },
    {
      title: 'Syllabus',
      path: '/syllabus/list',
      image: 'https://www.rcboe.org/cms/lib/GA01903614/Centricity/Domain/18072/syllabus3.png',
      description: 'View and manage syllabus records.',
    },
    {
      title: 'Schools',
      path: '/schools/list',
      image:'https://thumbs.dreamstime.com/b/school-building-vector-illustration-83905184.jpg',
      description: 'View and manage school records.',
    },
    {
      title: 'Classes',
      path: '/classes/list',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv-G96YSgWiPPyl46pLnr-Iesr6uen0nNDgQ&s',
      description: 'View and manage class records.',
    },
    {
      title: 'Fees',
      path: '/fees/list',
      image: 'data:image/jpeg;base64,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',
      description: 'View and manage fee records.',
    },
    {
      title: 'Admission',
      path: '/admission/form',
      image:'https://www.oxfordpublicschool.net.in/AdminContaintImage/14.jpg',
      description: 'Process new admissions.',
    },
    {
      title: 'Exam',
      path: '/exam/schedule',
      image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCEFv7_KTZ4xrZYdd9_Kif0FfK_N0fEAfuuQ&s',
      description: 'View and manage exam schedules.',
    },
  ];

  return (
     <Box p={2}>
      <Typography variant="h4" align="center" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardActionArea onClick={() => navigate(card.path)}>
                  <CardMedia
                    component="img"
                    height="140"
                    image={card.image}
                    alt={card.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h5" component="div">
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}



