/* Drone Repair Academy
   Facts checked against Betaflight docs, Oscar Liang's repair notes,
   LiPo maker sheets, and the DJI Mini 3 user manual. The manual for the
   aircraft in your hands wins if it disagrees. */
(function(){
  'use strict';
  const KEY='coveAcademy';
  const RANKS=[[0,'Recruit'],[200,'Apprentice'],[500,'Bench tech'],[900,'Airframe tech'],[1400,'Chief of the bench']];

  const LESSONS=[
    lesson('airbit','Air:bit 2','MakeKit','The aircraft this cove flies. MakeKit’s micro:bit drone, not a Makeblock Airblock.',
      [
        'The Air:bit 2 is MakeKit’s kit. A BBC micro:bit sits on the Air:bit control board, which has the motor drivers and the charger. Makeblock Airblock is a different product. Its parts and its numbers do not belong in this lesson.',
        'The motors are 10×20 mm coreless DC motors, marked 3.7 V, and the guide says to replace them when they wear. The MakeKit guide does not print a KV. With the nose at the top of the diagram, clockwise motors have red and blue wires on the front-left and rear-right. Counter-clockwise motors have black and white wires on the front-right and rear-left. Push a motor up into its wedge until it clicks, lead the cable through the notch, and plug it into the nearest connector.',
        'The props are Gemfan 65 mm polycarbonate, a CW and a CCW, with the letters near the hub. Lift one off with pliers on the stem only. Never bend a blade. A spare lying flat, blown straight down, turns with the clock if it is CW and against the clock if it is CCW.',
        'The pack is one cell, 3.7 V, 800 mAh. The big white plug goes into the grey connector on the control board. Charge from the Micro USB on that board, not from the micro:bit. The guide says about an hour, red while charging and green when done. Unplug the pack when you are not flying. Do not charge a damaged or punctured pack, and do not open one.',
        'The frame is 3 mm birch airply, six layers in the stack, held with nylon M3 screws and spacers. If the micro:bit says “no gyro”, snug the five top nuts with the 5.5 mm socket that came in the box. The two countersunk screws are a different part.',
        'The guide says lift-off takes about 50–60% throttle. Retailer pages, not the PDF, list takeoff weight about 90 g and flight time up to about 7 minutes. KV, a measured thrust figure, and a measured top speed are not published. The cove’s flight model labels its estimates: hover about 90 gf, max thrust-to-weight about 1.8, climb about 8 m/s², and a classroom cruise of 3.0 m/s.'
      ],
      'Worked example: the front-right motor is silent',
      [
        'A bird leaves the front-right Gemfan chipped and that motor dead. The white plug comes out of the grey connector first. Pliers on the stem only. That corner is CCW, black and white wires. Unplug the nearest connector, pull the 10×20 mm motor out of the wedge, click a new black/white motor in, wires through the notch, plug the nearest connector, then press a Gemfan marked CCW. Read the letter before the pack goes back in.'
      ],
      [
        step('Unplug the white battery plug from the grey connector','A connected pack can still spin a motor.'),
        step('Lift the Gemfan with pliers on the stem only','The blade is not a handle. Bending it ruins the prop.'),
        step('Match the new prop’s CW or CCW letter to that corner','Front-left and rear-right are CW. The other two are CCW.'),
        step('Click the 10×20 mm motor into the wedge and use the nearest connector','The wire colors have to match the prop on that corner.'),
        step('If the micro:bit says no gyro, snug the five top nylon nuts','Use the 5.5 mm socket. The countersunk screws are the wrong part.')
      ],
      [
        quiz('The Air:bit 2 motors are','10×20 mm coreless, 3.7 V. The guide does not print a KV','2207 size, 2400 KV brushless','Makeblock Airblock ducted fans',0,'The build guide names 10×20 mm coreless motors at 3.7 V. KV is not in it. Airblock is a different drone.'),
        quiz('The pack and the charger','1S 3.7 V 800 mAh. White plug into the grey connector. Charge from the control-board USB','A 4S pack on an XT60, charged from the micro:bit','Any USB pack, polarity optional',0,'The guide is specific: one cell, 800 mAh, grey connector, charger on the Air:bit board.'),
        quiz('Which prop goes on the front-left motor?','A Gemfan 65 mm marked CW. That motor’s wires are red and blue','Whichever blade is closest. Blade color is the direction','An F prop from a quad that labels props F and R',0,'Forward at the top of the MakeKit diagram: front-left and rear-right are CW. Read the letter. Do not bend the blade.')
      ]),
    lesson('safety','Safety first','Grounded','Battery off, props off, and a LiPo treated like it can burn.',
      [
        'A spinning prop does not look solid. It will cut skin before you can pull your hand back. On the bench, the battery comes off before your fingers go into the prop arc, onto the stack, or onto a connector you are resoldering.',
        'The Betaflight Motors tab can spin the motors. Remove every prop first, then connect the battery, then tick the box that says you understand the risk. A short, slow spin is enough to see direction. A long full-throttle run with no prop has no airflow and heats the motor.',
        'A standard hobby LiPo is not a DJI smart battery and not a LiHV pack. A normal LiPo cell is about 3.7 V nominal, 4.20 V full, and must not be charged as if it were a 4.35 V LiHV cell. Charge on the cell count printed on the label, at or under the label\'s charge rate, in a fire-resistant bag or pot, where you can see it. Do not charge a pack that is swollen, punctured, crushed, or was run below the maker\'s minimum.',
        'If you will not fly a standard pack for a couple of weeks, use the charger\'s Storage program. That lands near 3.8 V per cell. Maker sheets do not all use the same tenth of a volt: some say 3.80–3.85 V, others about 3.6–3.8 V. Follow the sheet in that pack\'s box. Store it cool, dry, out of a hot car, connectors covered so they cannot short.',
        'Carbon fiber conducts electricity. A motor screw that reaches the copper windings can short that motor. An analog video transmitter powered with no antenna can burn its output stage. Connect the antenna first.'
      ],
      'Worked example: the puffed pack',
      [
        'A pack comes off the quad soft and swollen after a hot day in a parked car. It still reads a voltage. Charging it "slowly to flatten it" is how packs catch fire. The repair stops there: do not charge it, do not puncture it, do not leave it on the couch. Put it somewhere non-flammable and take it to a battery recycling drop-off.'
      ],
      [
        step('Disarm, set the quad down, and disconnect the battery','The pack can spin a motor the moment a signal is present. It comes off before tools do.'),
        step('Remove the props before any motor test','The Motors tab is a motor test, not a hover test.'),
        step('Read the pack label: chemistry, cell count, and charge rate','A LiHV setting on a normal LiPo overcharges it.'),
        step('Charge only a healthy pack, in a fire-resistant container, while you are there','Swollen, punctured, or over-discharged packs do not go back on the charger.'),
        step('Run Storage mode before a long rest, then cover the connectors','About 3.8 V per cell, in the range that pack\'s own sheet allows.')
      ],
      [
        quiz('Before a motor test in Betaflight, you','Leave the props on so you can see the wash of air','Remove every prop, then connect the battery','Drain the LiPo to zero volts first',1,'Props come off first. The battery is connected only for the test, and only after the props are gone.'),
        quiz('A pack is swollen.','Charge it at half rate so it lies flat','Do not charge it. Recycle it at a battery drop-off','Puncture the foil outdoors to let the gas out',1,'A swollen cell is damaged. Charging it or opening it can start a fire.'),
        quiz('Storing a normal hobby LiPo for a few weeks.','Leave it full at 4.20 V per cell','Use the charger\'s Storage mode, about 3.8 V per cell, and follow that pack\'s sheet','Store it at 0 V so it cannot burn',1,'Full packs age faster. Empty packs fall below the safe floor. Storage mode is the middle.')
      ]),
    lesson('tools','The tool kit','Bench kit','The few tools that actually get used on a quad.',
      [
        'Most 5-inch frames use 1.5 mm, 2 mm, and 2.5 mm hex drivers. Yours may not. The frame manual lists the screw sizes, and a rounded-out screw is worse than walking to the right driver.',
        'Keep a matched set of spare props in both rotations. A chipped prop is a finished prop. Do not fly "just one pack" on a bent blade.',
        'A multimeter does two jobs you cannot do by eye: pack voltage, and connector polarity on a build you have not plugged in before. Continuity mode also finds a short on a battery lead before you plug a pack into it.',
        'A temperature-controlled iron, real flux, and solder are the electrical repair kit. Medium thread locker (the blue kind) is for metal screws you will want to remove later. High-strength red locker and any locker inside a bearing are the wrong tool. Nylon prop nuts do not need locker; they need to be snug enough that the prop cannot slip.',
        'Spare motor screws only help if they are the length the motor and frame allow. A longer screw is not a stronger screw.'
      ],
      'Worked example: the screw that was "close enough"',
      [
        'The build used 8 mm motor screws because the 6 mm ones had rolled under the bench. The motor spun on the bench, then got hot in the air and the quad tugged to that corner. Carbon had carried a short from a screw tip into the windings. The fix is the length in the manual, not more throttle.'
      ],
      [
        step('Battery off and props off','You are about to put a driver into the prop arc.'),
        step('Match the driver to the screw instead of camming it out','A stripped head turns a five-minute job into a drill-out.'),
        step('Compare the motor screw to the length in the frame or motor notes','The tip must not reach the windings.'),
        step('Look into the bell for a rubbed mark on the copper','That mark is the short.'),
        step('Fit the right screw, then keep blue thread locker off the bearing','Locker belongs on the threads of metal frame screws, not in the race.')
      ],
      [
        quiz('Carbon fiber and a long motor screw.','Carbon is an insulator, so length does not matter','Carbon conducts. A screw in the windings shorts the motor','Longer screws cool the stator',1,'This short can burn a motor and an ESC, and it can also make a quad flip on liftoff.'),
        quiz('Thread locker on a quad.','Red high-strength compound in the bearing and on the prop nut','Medium blue on metal-to-metal screws, kept out of bearings and off plastic','Superglue on the motor bell',1,'Blue locker can be undone later. Bearings and plastic are not fasteners.'),
        quiz('A motor with no prop on the bench.','A short slow spin shows direction. A long full-throttle run cooks it','Run it at full throttle for a minute to seat the bearings','You cannot learn the direction without a prop',0,'Oscar Liang\'s bench check is a brief spin, props removed.')
      ]),
    lesson('diagnose','Diagnosing a failure','Fault reader','Name the symptom before you buy a part.',
      [
        'Change one thing at a time, and write down what the quad actually did. "It crashed" is not a fault. "It flipped the instant the skids left the ground" is.',
        'Flips on takeoff: the usual cause is motor order or prop direction. On default Betaflight (Motor direction is reversed off, called props-in) motor 1 is the rear-left and turns clockwise, motor 2 is the front-left and turns counterclockwise, motor 3 is the rear-right and turns counterclockwise, and motor 4 is the front-right and turns clockwise. Props-out is the opposite, and it only matches the props if that reversed option is on. A flight-controller arrow that does not point forward, or a motor screw in the windings, can flip a quad too.',
        'Will not arm: Betaflight shows an arming flag in the OSD and in the CLI status command. THROTTLE means the stick is above min_check, so it is not fully down. ANGLE means the quad is not level. CALIB means the sensors are still booting, so wait. NOPREARM means the prearm switch is off. An ARM mode still has to exist on the radio. MSP or CLI means you are plugged into the configurator.',
        'Drifting: Angle mode self-levels, it does not hold a GPS position. Acro does not even self-level, so wind drift there is normal. A steady pull in Angle mode is often a tilted accelerometer mount, a bent arm, or a mismatched prop. Calibrate the accelerometer on a real level surface before you add trim.',
        'Jello in the video is vibration: a bent or chipped prop, a loose stack screw, or a soft mount that is crushed. One motor that will not spin is a signal wire, a solder joint, that ESC, or that motor, checked with the prop off. One motor hot after a normal flight is a rough bearing, a bent shaft, or a screw in the windings. A short flight on one pack, with the others fine, is often a tired or cold LiPo sagging under load. ESC beeps are that ESC\'s language: power-up tones, then usually another set when it hears the flight controller. The chart is in the BLHeli_32, Bluejay, or AM32 notes for that ESC, not a universal table. No video: wrong channel or an unbound digital air unit, a camera lead, the wrong camera voltage, or an antenna that was never fitted. GPS that never locks indoors will not lock indoors. A compass calibrated on a steel bench will point at the bench.'
      ],
      'Worked example: the cartwheel',
      [
        'The quad is built, the props look tidy, and the first throttle input flips it onto its back. That is not a tune problem yet. Props come off. In the Motors tab, slider 2 spins the rear-right motor instead of the front-left, and the front-left motor that does spin is turning clockwise. Two faults: order and direction. Reorder the outputs, reverse that motor, put the props on to match, and the same throttle input lifts instead of cartwheeling.'
      ],
      [
        step('Disconnect the battery and remove the props','You are about to command motors.'),
        step('Check the flight-controller arrow points to the nose','A backwards board feels like backwards controls and can flip the craft.'),
        step('In the Motors tab, see which physical motor each slider spins','Order first: the number has to land on the right corner.'),
        step('Compare each spin to the props-in map, or props-out if that option is enabled','Direction is the other half of a takeoff flip.'),
        step('If order and direction were already right, check for a screw touching windings','That short is the less common cause, and it still flips quads.')
      ],
      [
        quiz('A quad flips the instant it lifts.','The compass is installed upside down','Motor order or prop direction does not match','The goggles are on the wrong band',1,'Direction and order are the first checks. Compass error does not cartwheel a quad off the grass.'),
        quiz('One motor is hot. The other three are warm at most.','The radio timer is set wrong','That motor may have a rough bearing, a bent shaft, or a screw in the windings','It needs more GPS satellites',1,'Heat in one corner is a fault in that corner.'),
        quiz('The OSD says THROTTLE and will not arm.','The throttle stick is above min_check. Put it fully down','The video transmitter is in pit mode','The props are the props-in set',0,'THROTTLE is a stick check, from Betaflight\'s arming flags.')
      ]),
    lesson('props','Props','Prop match','The right blade on the right motor, marked face up.',
      [
        'A propeller is a rotating wing. The leading edge has to bite the air. Upside down, it makes little lift and a lot of noise. On a typical FPV prop the molded numbers sit on the top face.',
        'Clockwise props go on clockwise motors. On default Betaflight props-in, that is motors 1 and 4. Counterclockwise props go on motors 2 and 3. If you enabled Motor direction is reversed, every motor swaps direction and the props have to swap with them. Mixing the two is the flip-on-takeoff fault.',
        'The nut, or the screws on a DJI-style prop, only need to stop the prop slipping on the bell. Crushing the hub with a cheater bar cracks it. A nylon lock nut does not want thread locker.',
        'The DJI Mini 3 manual is a clean worked case of a different system. That aircraft has two prop types. Marks on the props match marks on the motors. A broken blade means you remove both propellers and screws on that motor and replace them with two from the same official package. You do not mix packages, and you do not bolt on a 5-inch FPV prop. Other DJI models differ. Some use press-fit props. Use the book for that model.',
        'After a crash, sight along each blade. A bend you can see is a bend the camera will show as jello, and a bend the motor will feel as vibration.'
      ],
      'Worked example: tidy props, wrong corners',
      [
        'All four nuts are tight and the numbers face up. The quad still flips. The two clockwise props are on motors 2 and 3, which turn counterclockwise in a default props-in setup. Tight and neat is not the same as matched. Swap them onto motors 1 and 4, confirm the motors really turn that way with the props off, and try the hop again in a clear space.'
      ],
      [
        step('Read the rotation mark on each prop and on each motor','CW and CCW are not interchangeable.'),
        step('Seat the prop with the marked face up','An upside-down prop barely lifts.'),
        step('Tighten until the prop cannot slip on the bell','Snug. Not crushed.'),
        step('Tug the prop. It should turn only if the bell turns with it','A slipping prop makes no thrust and heats the motor.'),
        step('Arm only when every corner matches the diagram you actually configured','Props-in and props-out are both valid. Mixing them is not.')
      ],
      [
        quiz('Default Betaflight, "Motor direction is reversed" off.','Motors 1 and 4 clockwise, 2 and 3 counterclockwise. 1 rear-left, 2 front-left, 3 rear-right, 4 front-right','All four motors clockwise','Motor 1 is the front-right',0,'That is the props-in map from Betaflight\'s motor diagram and Oscar Liang\'s flip guide.'),
        quiz('A prop fitted upside down.','It is fine if the nut is tight','It makes little lift. The marked face goes up','Only the rear props care',1,'The airfoil is facing the wrong way.'),
        quiz('A chipped prop on a DJI Mini 3.','Replace all four with 5-inch FPV props','Replace both propellers on that motor with two from the same official package','Fly it if the chip is small',1,'The Mini 3 manual says both props on that motor, same package, official blades only.')
      ]),
    lesson('motors','Motors','Bell check','Bearings, shafts, and the screw that must not touch copper.',
      [
        'A hobby motor is a bell of magnets over a stationary winding. If the bearing is dry or dented, the bell feels gritty when you turn it by hand. If the shaft is bent, the bell wobbles and the whole arm vibrates. Either one runs hot, and heat cooks the winding and the ESC that feeds it.',
        'Do that hand check with the battery unplugged and the prop off. Never grab a spinning bell.',
        'Screw length is a measured thing. The frame or motor page lists it. Too long, the tip meets the copper. Because the carbon arm conducts, that is a short. The motor may still spin on the bench and then flip the quad, or simply cook, once it is working hard.',
        'When you replace a motor, three wires go to the ESC. Swapping any two wires reverses the direction on a normal three-phase motor. The cleaner tool on a modern ESC is the direction setting in BLHeli_32, Bluejay, or AM32, or Betaflight\'s Motor Direction wizard. Props stay off while you find out.',
        'After the new motor is on, one slider, one corner, a brief spin. Then the prop goes on to match that spin.'
      ],
      'Worked example: one motor too hot to touch',
      [
        'Three bells are warm after a pack. The front-right will burn a finger. The pack comes off and the motor sits until it is cool. The prop comes off. Turned by hand, the bell grinds and the shaft is visibly out of true. That is a dead bearing and a bent shaft, not a tune. A new motor, the screw length checked against the windings, a props-off direction check, then a hover. If the bell had been smooth and a screw tip was buried in the copper, the screw would have been the fault instead.'
      ],
      [
        step('Disconnect the battery and let a hot bell cool','Skin is not a temperature probe you want to use twice.'),
        step('Remove the prop on that corner','The hand check is a hand check.'),
        step('Turn the bell slowly. Feel for grit and look for a wobble','Grit is a bearing. Wobble is a bent shaft.'),
        step('Check that each screw tip stops short of the windings','A rub mark on the copper is a short.'),
        step('Replace the motor if the shaft is bent or the bearing is rough','A bent shaft does not straighten into a smooth hover.'),
        step('Props off, confirm direction, then fit the matching prop','A new motor is allowed to be wired backwards until you check.')
      ],
      [
        quiz('How do you feel a bad bearing?','Battery on, prop on, catch the spinning bell','Battery off, prop off, turn the bell by hand','Heat the bell with the iron until it frees up',1,'Grit and wobble show up with the power gone.'),
        quiz('Motor screws.','Use the longest screw that starts in the hole','Use the length that cannot reach the windings','Leave the screws out so the motor can float',1,'Too long is a short. Too loose is a motor departing the arm.'),
        quiz('A replacement motor is bolted on. Next.','Full-throttle punch over concrete','Props off, confirm that corner in the Motors tab','Compass calibration on the kitchen table',1,'Direction is unknown until you see it spin.')
      ]),
    lesson('escs','ESCs','Signal path','The chip that turns a motor command into three phases.',
      [
        'Each arm\'s ESC takes a throttle command from the flight controller and drives one motor. On a modern Betaflight quad that command is usually DShot, a digital signal. DShot does not get the old analog treatment of calibrating throttle endpoints. If someone "calibrates the ESCs" the way a car ESC is calibrated, they are following the wrong manual.',
        'What you do check is direction, in the Motors tab, props off, and that the motor protocol in Betaflight matches what the ESC speaks. A fresh firmware flash can leave the protocol disabled until you pick one. Bidirectional DShot is what RPM filtering needs. If the ESC is not sending RPM telemetry, Betaflight can refuse to arm and show RPMFILTER.',
        'A motor that twitches or sits dead is, in order: the solder joint and signal wire, the protocol, that ESC, that motor. Test one slider. Do not spin the other three "to compare" with props on.',
        'Startup music means the ESC has power. A second phrase usually means it has seen a valid signal from the flight controller. A repeating beep with no signal often means power and no flight-controller command. The exact count is in that firmware\'s notes. Do not borrow a beep chart from a different ESC.',
        'Replacing a 4-in-1 is a wiring job: battery pads with the right polarity, the signal harness seated, the capacitor still on the power leads if that board uses one, then a props-off motor test and a current-sensor check if you use on-screen milliamp hours.'
      ],
      'Worked example: motor 3 never spins',
      [
        'Sliders 1, 2, and 4 spin. Slider 3 is silence, and there is no startup tone from that corner of a 4-in-1. The signal wire for motor 3 has a dull, balled joint that lifts when tugged. Resolder that pad, props still off, and slider 3 spins. Direction is counterclockwise, which is what motor 3 wants on a default props-in quad. Only then does the prop go back on.'
      ],
      [
        step('Battery off before you touch the solder','The pads are on the battery rail.'),
        step('Inspect the signal wire and the joint for the dead motor','A lifted or dull joint is a common miss.'),
        step('Confirm the motor protocol matches the ESC','DShot is the usual choice. Disabled protocol will not arm.'),
        step('Props off, test that motor alone','One slider. Brief spin.'),
        step('If the ESC itself is dead, replace it and recheck direction','A new ESC does not remember the old motor directions.'),
        step('Do not run an analog endpoint calibration on DShot','DShot has no throttle pulse to calibrate.')
      ],
      [
        quiz('DShot and calibration.','Calibrate endpoints the way an old analog car ESC is calibrated','DShot is digital. Check direction. Do not calibrate endpoints','DShot means there is no ESC',1,'Endpoint calibration is for analog protocols such as standard PWM.'),
        quiz('One motor twitches and will not run.','Check that signal joint, then test it alone with the prop off','Switch the pack to LiHV and try again','Reverse the battery plug with pliers',0,'Polarity is not a troubleshooting step you do with pliers.'),
        quiz('ESC beeps.','Every ESC in the world shares one beep chart','Power-up tones, then usually a phrase when it hears the flight controller. The chart is that ESC\'s manual','Beeps mean the pack is in Storage mode',1,'BLHeli_32, Bluejay, and AM32 do not share one script.')
      ]),
    lesson('fc','Flight controller','Arrow forward','The board is the pilot. Its arrow is the nose.',
      [
        'The flight controller reads the gyro and tells the ESCs what to do. The little arrow on the board is the nose it believes in. Point that arrow at the real nose unless you have set a board alignment on purpose and checked it. A backwards board is a quad that corrects the wrong way, which looks like a flip or a sudden loss of control.',
        'Before an old board dies completely, connect it and save the CLI output of diff all, and photograph the wiring. That diff is a note of your settings for that board. It is not a file to paste into a different board. Pins and a target name that "looks close" are how receivers end up on the wrong UART.',
        'UARTs are the serial ports. The receiver had one, the video control might have had one, a GPS has one. Move each job to a free UART on the new board and turn the old one off. Two devices on one UART will both misbehave.',
        'After the new board is flashed with its own target, props come off and the motor sliders get the same order-and-direction check as a new build. Then the accelerometer is calibrated if you use Angle or Horizon.'
      ],
      'Worked example: new board, old habits',
      [
        'The replacement FC is the same shape and a different target name. Pasting the old diff all maps motor 1 onto a pin the new board uses for an LED. Nothing spins, and one pad gets hot. The recovery is the new board\'s target, ports set by hand from the photograph, then a props-off motor check. The old diff stays in a note as a reminder of rates and switches, not as a script.'
      ],
      [
        step('Save diff all and photograph the wires while the old board still connects','After it is dead, the settings are gone.'),
        step('Battery off, then note which way the arrow points','The new board\'s arrow has to agree with the nose.'),
        step('Move the receiver, video, and GPS onto UARTs you actually enable','One job per UART.'),
        step('Flash the target that belongs to the new board','A similar name is not the same board.'),
        step('Props off, check motor order and direction','The mixer does nothing useful if slider 1 is the wrong corner.'),
        step('Calibrate the accelerometer if you fly a self-level mode','Betaflight can refuse to arm until this is done.')
      ],
      [
        quiz('The arrow on the flight controller.','It should point at the nose, unless you set an alignment and checked it','It always points at the rear','Arrow direction cannot cause a flip',0,'Betaflight\'s own "spazzing" checks start with orientation.'),
        quiz('A saved diff all.','Paste any diff from the internet onto a different board','It is a note for that board. Do not paste it onto another target','It erases the radio',1,'Pin maps are part of the target. A foreign diff can assign motors to the wrong pins.'),
        quiz('After a fresh Betaflight 4.2-or-later flash.','The motor protocol can be disabled until you choose one, and the accelerometer may need a calibration','It will arm with no motor protocol selected','Stick arming is the recommended default',0,'The 4.2 notes made protocol selection and accelerometer calibration arming requirements. Stick arming shipped off.')
      ]),
    lesson('video','Camera, gimbal, and video','Picture first','An antenna before power. A camera at the voltage on its label.',
      [
        'Analog and digital video fail in different ways, and the flight controller is often fine while the picture is not.',
        'An analog video transmitter that is powered with no antenna can burn its radio stage. Screw the antenna on, or fit the whip, before the battery. Then put the goggles on the same band and channel. Pit mode and a locked power level are other reasons for a black screen that is not a dead camera.',
        'FPV cameras are picky about voltage. Many want 5 V. The number is on the camera. Battery voltage into a 5 V camera is how cameras die on the first plug-in. The connector is usually video, ground, and power. Seat it. A half-seated plug is a rolling picture or no picture.',
        'A DJI digital air unit (O3 and the older air units) is a camera and a radio. It is not the flight controller. Binding and its firmware follow that unit\'s DJI instructions. Betaflight still flies the quad, and it only needs the right UART if you use the air unit\'s control or OSD features. Do not try to load Betaflight onto the air unit.',
        'A DJI consumer gimbal, on something like a Mini or an Air, is not a stack you rebuild with standoffs. A bent arm or a torn ribbon is a crash repair, and the calibration lives in the official app. Forcing a seized gimbal finishes it. If the model\'s manual sends that repair to DJI, that is the repair.'
      ],
      'Worked example: black goggles, healthy quad',
      [
        'The motors spin on the bench with the props off, so the flight controller is alive. The goggles stay black. The analog antenna is in a parts tin, and the transmitter was powered anyway. That VTX may already be damaged. The working sequence, on the next build, is antenna first, then battery, then match the channel. If the antenna had been on, the next checks would be the channel and the camera\'s 5 V plug.'
      ],
      [
        step('Fit the antenna before an analog video transmitter gets power','Transmitting into nothing cooks the output.'),
        step('Match the goggle channel, or bind the digital air unit the way its manual says','A perfect camera on the wrong channel is still a black screen.'),
        step('Reseat the camera connector','Video, ground, and power all have to meet.'),
        step('Confirm the camera voltage against the print on the camera','A 5 V camera does not want raw battery voltage.'),
        step('Get a picture before you arm','A hover is a bad time to discover the lead is loose.')
      ],
      [
        quiz('Analog video transmitter, no antenna.','Power it bare so it stays cooler','Connect the antenna first. Transmitting with none can burn it','The antenna is only for GPS',1,'The antenna is the load for that radio. No load, the output stage suffers.'),
        quiz('Camera power.','Feed every camera from the raw battery leads','Use the voltage printed on the camera','Cameras take power from the radio receiver',1,'The label is the spec. Guessing high destroys the camera.'),
        quiz('A DJI air unit has no image.','Flash Betaflight onto the air unit','Bind it the way that unit\'s manual says. The flight controller is a different computer','Run an analog ESC calibration',1,'The air unit\'s radio link and the flight controller are separate.')
      ]),
    lesson('frame','Frame arms','Straight arm','A bent arm flies bent. Carbon cracks if you bully it.',
      [
        'The arm holds the motor at a set distance and a set angle. Bend it and that motor pushes slightly the wrong way, which shows up as a drift and as vibration in the video. A crack in carbon can keep growing.',
        'Front and rear arms are not always the same part. Match the replacement to the one that broke, including the hardware stack of washers and standoffs.',
        'Medium blue thread locker goes on metal screws threading into metal, where the manual expects it. It does not go into bearings, onto plastic, or onto a nylon prop nut. Red high-strength locker is a poor choice for screws you will want out again.',
        'Snug is the torque. Carbon creaks when it is about to crack. Standoffs that are too short bow the stack. Standoffs that are mismatched twist it. A twisted stack is a vibration source and a confusing accelerometer.',
        'After the arm is on, the motor screw check from the motor lesson still applies. New arm, same risk of a screw that is now too long.'
      ],
      'Worked example: the "it pulls left" quad',
      [
        'Angle mode is calibrated and it still walks left. Sighting down the left arm, the motor is toed in from a cartwheel landing. The carbon is creased. A new arm, blue locker on the metal screws, screws stopped short of the windings, and the pull is gone. Trim would have hidden it for one pack and left the vibration.'
      ],
      [
        step('Battery off and props off','The arm repair happens inside the prop circle.'),
        step('Match the new arm to the broken one','Front and rear can be different parts.'),
        step('Blue thread locker on metal-to-metal screws, none in the bearings','You will remove these screws again.'),
        step('Tighten until snug, and stop when the carbon complains','Overtightening cracks the arm.'),
        step('Sight along the arm. It should be straight','A toed-in motor flies to the side.'),
        step('Recheck motor screw length against the windings','A new stack of hardware changes how deep a screw goes.')
      ],
      [
        quiz('Thread locker on frame screws.','Red high-strength, including inside the bearing','Medium blue on metal screws you may remove later, kept out of bearings','Thread locker on the blades',1,'Blue is the removable grade. Bearings are not threads.'),
        quiz('A bent arm.','It is cosmetic. Flight is the same','It points thrust the wrong way and adds vibration. Replace it, or straighten only if that frame\'s manual allows','Bend the opposite arm to match',1,'Matching a second bend doubles the fault.'),
        quiz('Tightening carbon.','Tighten until the arm creaks so it cannot vibrate','Snug. Overtightening cracks carbon','Carbon needs no screws',1,'The creak is the material failing.')
      ]),
    lesson('battery','Battery and connectors','Polarity','The label, the meter, and the storage voltage.',
      [
        'Read the label before the charger is involved. Chemistry (LiPo or LiHV), cell count (a 4S pack is four cells, about 14.8 V nominal, 16.8 V full if it is a normal LiPo), capacity, and the maximum charge rate. The charger has to be told the same chemistry and the same cell count. A wrong cell count is how packs are overcharged.',
        'A normal LiPo cell is full at 4.20 V. LiHV is a different chemistry and uses a higher full voltage. Do not pick LiHV because you want more flight time from a LiPo.',
        'On a build that has never seen a pack, confirm polarity with a meter before the first connection. Reversed polarity destroys ESCs. Do not force a connector. XT30 and XT60 look related and are not interchangeable. The balance lead is how the charger sees each cell. Do not cut it off. Tape it so the pins cannot short in a bag.',
        'A small spark as a pack with big capacitors plugs in is common. Smoke, a sweet smell, or a pack that is hot is not. Stop.',
        'Storage, again, because this is the failure that shows up a month later: about 3.8 V per cell via Storage mode, cool and dry, fire-resistant container. Sheets differ between roughly 3.6–3.8 V and 3.80–3.85 V. The pack\'s sheet is the one you follow. A DJI Intelligent Flight Battery is not this kind of pack. Those batteries have their own care in that aircraft\'s manual, including official chargers and firmware that matches the aircraft. Do not peel a DJI pack open.',
        'Short flights on a pack that sags, while a newer pack flies a normal time, are a tired pack or a cold pack, not a mystery in the flight controller. High internal resistance shows up as voltage sag under load.'
      ],
      'Worked example: the backwards XT60',
      [
        'A new lead is soldered "the way it looked" and forced into the ESC. The ESC never talks again. A meter, used before that first plug, would have shown the polarity swapped relative to the ESC\'s pads. The replacement ESC is wired from the meter, not from memory. Red is usually positive and black usually negative, and "usually" is why the meter exists.'
      ],
      [
        step('Read chemistry, cell count, and the charge rate on the label','The charger has to be set to those, not to a guess.'),
        step('Meter a new build\'s connector before the first pack','Reversed polarity kills the ESC.'),
        step('Charge a healthy pack in a fire-resistant container, in the room with you','Unattended charging is how a small failure becomes a fire.'),
        step('Stop if it swells, gets hot, or smells sweet','That pack is done. Do not "finish the charge."'),
        step('Use Storage mode for a pack that will sit','About 3.8 V per cell, inside the range on that pack\'s sheet.'),
        step('Recycle swollen, punctured, or over-discharged packs','They do not go back on the charger.')
      ],
      [
        quiz('Full voltage of one normal LiPo cell.','4.20 V. LiHV is a different pack and a higher voltage','5.00 V','3.00 V is full',0,'4.20 V is the normal LiPo ceiling. Do not borrow the LiHV number.'),
        quiz('A connector you soldered yourself.','Force it on. Connectors only fit one way, always','Confirm polarity with a meter first. Reversed polarity destroys the ESC','Red is ground on every brand',1,'House keying is not a substitute for a meter on a lead you just made.'),
        quiz('Storage voltage.','Leave it at 4.20 V for a month','About 3.8 V per cell. Use Storage mode and that pack\'s sheet, which may say 3.6–3.8 V or 3.80–3.85 V','Drain it to 0 V',1,'The sheets disagree by a tenth. They agree you do not store full or empty.')
      ]),
    lesson('solder','Soldering basics','Shiny joint','Heat the pad and the wire. Feed solder into the joint.',
      [
        'A good joint is metal that flowed together, not glue that happens to be shiny. Clean the tip, tin it, and use flux. Flux is what lets the solder wet the copper.',
        'Heat the pad and the wire, then touch solder to that joint so it melts into the work. Feeding a blob onto the iron and dabbing it on a cold pad makes a cold joint that looks occupied and conducts until the quad vibrates.',
        'A few seconds is the whole heat cycle for a small pad. If it has not flowed, stop, add flux, and try again. Lingering lifts the copper off the board. A lifted pad is damage. More heat will not press it back on.',
        'Lead-tin solder sets shiny. Lead-free can look dull and still be fine. The test is the tug: the wire must not peel off, and the joint must not move after it has gone solid. Hold the wire still while it freezes.',
        'Vibration undoes a pretty joint that has no strain relief. A zip tie or a dab of the wire dress the board maker allows, so a crash cannot lever the pad off. Flux smoke is not a battery fire. Smoke from a component after you plug in is. Unplug.',
        'Battery leads are large pads and they suck heat. A hotter iron for a short time beats a cool iron for a long time. The capacitor and the ESC do not enjoy a long bake.'
      ],
      'Worked example: the motor pad that lifted',
      [
        'The joint would not wet, so the iron stayed on the pad. The copper curled up. That pad is no longer a pad. The repair is not another thirty seconds of heat. It is a careful bridge to the trace, if you have the skill and the board is worth it, or a replacement ESC. The next joint gets flux first and a short heat cycle.'
      ],
      [
        step('Clean and tin the iron','A dry tip does not transfer heat into the pad.'),
        step('Flux the pad and the wire','Solder flows where the flux has cleaned.'),
        step('Heat the pad and the wire together','The work melts the solder, not a dangling blob.'),
        step('Feed solder into the joint until it wets, then take the heat away','A few seconds. Then stop.'),
        step('Hold the wire still until the joint is solid','Movement while it freezes makes a grainy, weak joint.'),
        step('Tug-test it and add strain relief','Vibration is the second test, after your fingers.')
      ],
      [
        quiz('Where does the solder melt?','On the iron, then drip it onto a cold pad','On the heated pad and wire','It does not need to melt if you press hard',1,'The joint has to be hot enough to wet. The iron is only the heat source.'),
        quiz('The copper pad lifts.','Keep heating until it lies down','Stop. The board is damaged. More heat is not the repair','Fill the hole with thread locker',1,'A lifted pad is delaminated. Heat will lift the next one too.'),
        quiz('A joint that looks fine.','It can still crack if a crash can lever the wire. Add strain relief','Vibration does not affect solder','Glue the iron to the frame as a brace',0,'The pad is thin copper. Give the wire a different place to pull against.')
      ]),
    lesson('calibrate','Calibration','Level and centered','Accel on a real level. Radio centered. DShot is not an ESC calibration.',
      [
        'The gyro zeros itself when the quad sits still at power-up. If you pick it up while it is booting, that zero is wrong and the quad twitches or drifts until you reboot it and leave it alone.',
        'The accelerometer is separate. Betaflight\'s calibration sits the quad on a flat, level surface and asks you not to touch it. Since the 4.2 release, arming can be blocked until this is done if you use a feature that needs the accelerometer, including Angle and Horizon. A calibration on a crooked workbench teaches the quad that crooked is level, and Angle mode will drift forever.',
        'The radio, in the Receiver tab, should rest near 1500 microseconds at stick center and move to roughly 1000 and 2000 at the ends. If a stick rests at 1600, fix the subtrim on the radio. Do not "fix" it by bending the gimbal.',
        'A compass, if the quad even has one, is calibrated outside, away from cars, rebar, speakers, and the steel bench. Power wires next to the compass pull it. Freestyle quads often have no compass and do not need one to arm. GPS that is used for a rescue mode does need a compass you trust, and it needs a view of the sky. Indoor satellite counts stay bad because the roof is in the way.',
        'ESC endpoint calibration is for analog signals. DShot does not use it. The motor check that replaces it is the direction check, props off.'
      ],
      'Worked example: the Angle-mode drift',
      [
        'The quad holds a tilt to the right whenever Angle mode is on, and flies normally in Acro. That split is the accelerometer, not the motors. Calibrating it on a bubble-level table, quad still, clears the drift. The earlier calibration had been done on a bench that sloped toward the pilot, so the quad had been "level" to a hill.'
      ],
      [
        step('Props off before any step that can spin a motor','Calibration day is still a prop-off day.'),
        step('Leave the quad still while it boots so the gyro can zero','Moving it during the beep stores a bad zero.'),
        step('Calibrate the accelerometer on a truly level surface','Angle mode believes whatever you teach it.'),
        step('Center the sticks near 1500 µs in the Receiver tab','A stick that rests high looks like a command.'),
        step('If a compass is fitted, calibrate it outdoors away from metal','A steel bench is a magnet.'),
        step('Skip endpoint calibration when the protocol is DShot','Check motor direction instead.')
      ],
      [
        quiz('Accelerometer calibration.','Wave the quad through the air','Set it on a level surface, run the calibration, and do not touch it','Calibrate it while it is armed',1,'The Sensors and Setup tools want the quad still and level.'),
        quiz('Compass calibration.','On the steel bench, next to the car','Outdoors, away from cars, rebar, and speakers, and only if a magnetometer is installed','Every freestyle quad needs one before it can arm',1,'Most freestyle setups have no compass. A bad compass is worse than none if you trust GPS rescue.'),
        quiz('Stick center in Betaflight.','About 1500 µs at rest, travel roughly 1000 to 2000','Center should read 0','Endpoints do not matter',0,'That is the receiver scale the firmware expects.')
      ]),
    lesson('firmware','Firmware','Right target','Betaflight for the flight controller. DJI\'s own app for a DJI aircraft.',
      [
        'Two different computers get called "the firmware," and they are not interchangeable.',
        'On a Betaflight quad, the flight controller firmware has to be the target for that board. The name is on the board, in the configurator when it was last connected, or on the board maker\'s page. A target that merely looks similar can map motors onto the wrong pins. Before you flash, save diff all and a picture of the Ports tab. After a fresh flash on 4.2 or later, choose the motor protocol, because it can come up disabled, and calibrate the accelerometer if you use self-level modes. Do not paste a tune from an older major version and assume the sliders still mean the same thing.',
        'If the board will not connect for a flash, use the boot-button steps that board\'s page documents. Do not walk down a list of random targets hoping one answers.',
        'A DJI consumer aircraft is the other path. The DJI Mini 3 manual says to update the aircraft and the remote controller with DJI Fly, or with DJI Assistant 2 (Consumer Drones Series), and to follow the on-screen steps. In DJI Fly the remote has to be linked and the phone needs a network. You do not load Betaflight onto a Mini 3. Other DJI models name their own Assistant build. Use the manual for the model you hold.',
        'A DJI air unit on a custom quad is a third thing: a video radio. Update it with the Assistant DJI lists for that unit. The flight controller beside it is still Betaflight. Flashing one does not flash the other.',
        'Whatever the manual says about battery level and a stable power source during an update, follow it. Pulling the plug mid-flash is how boards and aircraft become bricks.'
      ],
      'Worked example: two updates in one afternoon',
      [
        'A Mini 3 and a 5-inch quad both want an update. The Mini 3 goes through DJI Fly, linked to its controller, and the app\'s prompts. The 5-inch is connected to Betaflight Configurator, diff all saved, and the target string copied from the board before the flash. Afterwards the motor protocol is set to DShot, the accelerometer is calibrated, and the props-off motor check passes. Neither file was loaded onto the other aircraft.'
      ],
      [
        step('Save diff all and note the board target before a Betaflight flash','You cannot reconstruct a lost config from memory.'),
        step('Flash that target, not a lookalike','Pin maps are part of the target name.'),
        step('Set the motor protocol if the fresh flash left it disabled','4.2 and later can ship that way on purpose.'),
        step('Calibrate the accelerometer if you use Angle or Horizon','Arming can stay blocked until you do.'),
        step('Props off, confirm motor order and direction','A flash does not prove the wiring.'),
        step('For a DJI Mini 3, use DJI Fly or DJI Assistant 2 (Consumer Drones Series)','Follow that manual. Do not load Betaflight onto it.')
      ],
      [
        quiz('Which Betaflight file do you flash?','The target that matches the board in front of you','The newest target whose name is almost the same','Random targets until one connects',0,'A wrong target is a wrong pin map.'),
        quiz('Updating a DJI Mini 3.','DJI Fly, or DJI Assistant 2 (Consumer Drones Series), following that manual','Betaflight Configurator','Skip every update',0,'The Mini 3 manual names those two official tools.'),
        quiz('A custom quad with a DJI air unit.','The air unit is the flight controller','Update the air unit with the Assistant DJI lists for it. Update the flight controller in Betaflight','One flash covers both',1,'They are two devices that share a frame.')
      ]),
    lesson('preflight','Pre-flight checklist','Cleared hot','The minute before you arm, every time.',
      [
        'The repair is not finished when the screws are in. It is finished when a short, deliberate check says the quad matches the one you meant to fly.',
        'Props: right rotation for the motors you actually configured, marked face up, no chips, nuts or screws snug, and a tug that proves they are locked to the bell. The DJI Mini 3 manual also says to recheck prop screws on a regular flying interval and to throw out aged or chipped blades. Same idea, that manual\'s hardware.',
        'Battery: strapped so it cannot slide into the props, voltage known, balance lead tucked and not able to short. A DJI aircraft wants the official battery seated the way its diagram shows.',
        'Antennas: fitted, and not standing in the prop arc. An analog VTX does not get powered without its antenna.',
        'Radio: correct model, arm switch in the disarmed position while you carry the quad. Stick arming is off by default in modern Betaflight because a stick bump can disarm you in the air, or arm you in your hand. Use a switch, and know how to disarm.',
        'People, animals, and the place: clear of the prop wash and legal for you to fly. A DJI Fly checklist and this page do not replace the rules where you live. Arm when you are ready to fly, not while you walk to the pad.'
      ],
      'Worked example: the almost-ready hop',
      [
        'The new motor checks out in the Motors tab. Props go on. One clockwise prop is still on a counterclockwise motor from the earlier test fit. The checklist\'s first line catches it, because "props match the diagram" is a look, not a hope. Swap, tug, clear the patch, arm switch off until your hand is on the radio and the quad is on the ground. The hop is a meter, a few seconds, then disarm. That is the test flight, not a pack around the trees.'
      ],
      [
        step('Props: rotation, condition, and a tug test','This is the flip check and the jello check in one look.'),
        step('Battery strapped, voltage checked, balance lead covered','A sliding pack becomes a prop strike.'),
        step('Antennas on, and outside the prop arc','Picture and control both need them, and the props must not eat them.'),
        step('Right model on the radio, arm switch disarmed','Carry it disarmed.'),
        step('People and animals clear, and you are allowed to fly there','The checklist does not grant airspace.'),
        step('Arm only to fly, and be able to disarm','A switch you have not found yet is not a switch.')
      ],
      [
        quiz('Ready to arm.','Arm it in a crowd to see if the props are right','Props checked, battery strapped, antennas clear of the props, people clear, switch disarmed until you mean to fly','Skip the antenna for a short hover',1,'The short hover is when a bad prop and a missing antenna still hurt you.'),
        quiz('Local flying rules.','This academy replaces them','You still follow the rules where you are','Night is always fine',1,'Manufacturer checklists and this lesson are not a permit.'),
        quiz('The arm switch while you carry the quad.','Armed, so it is ready','Disarmed. Arm when it is on the ground and you can disarm again','Stick arming is the safer default',1,'Betaflight turned stick arming off by default because accidental disarming is a crash.')
      ])
  ];

  const DRILLS=[
    {
      id:'flip', title:'It flips on takeoff', badge:'No more cartwheels', xp:80,
      symptom:'You raise the throttle a little and the quad instantly flips onto its back.',
      detail:'On a default Betaflight quad this is motor order or prop direction until you prove otherwise. A screw in the windings can do it too. The compass will not.',
      state:{battery:true, props:true, hot:false, caption:'Props on · battery in'},
      order:['batt','props','check','fix','refit'],
      actions:[
        act('batt','Disconnect the battery',{battery:false, caption:'Battery off'}),
        act('props','Remove all four props',{props:false, caption:'Props off · battery off'}),
        act('check','In the Motors tab, spin one motor at a time and compare it with the diagram',{caption:'Checking order and direction'}),
        act('fix','Reverse the motor that spins the wrong way, or reorder the outputs',{caption:'Order and direction match the diagram'}),
        act('refit','Fit each prop to the matching motor, numbers up, nut snug',{props:true, caption:'Props match the arrows'}),
        act('punch','Leave the props on and punch the throttle to watch the flip again', null, 'A prop at takeoff speed will cut you, and repeating the flip can burn a motor. Battery off, props off, then look at direction.'),
        act('compass','Calibrate the compass and try the same takeoff', null, null, 'A compass fault does not flip a quad the instant it leaves the ground. Check motor order and prop direction first.')
      ]
    },
    {
      id:'hot', title:'One motor is too hot', badge:'Cool corner', xp:80,
      symptom:'After a normal pack, three motors are warm and the front-right will burn a finger.',
      detail:'One hot motor is that motor: a rough bearing, a bent shaft, or a screw touching the windings.',
      state:{battery:true, props:true, hot:true, caption:'Front-right motor hot'},
      order:['batt','cool','prop','feel','replace'],
      actions:[
        act('batt','Disconnect the battery',{battery:false, caption:'Battery off · motor still hot'}),
        act('cool','Wait until the bell is cool enough to touch',{hot:false, caption:'Cool enough to handle'}),
        act('prop','Remove the prop on that motor',{props:false, caption:'Prop off that corner'}),
        act('feel','Turn the bell by hand and look at the screw tips',{caption:'Feeling for grit, wobble, and a screw in the copper'}),
        act('replace','Replace the motor if the bearing is rough or the shaft is bent, or replace screws that reached the windings',{caption:'Corner repaired · confirm direction before the prop goes on'}),
        act('grab','Grab the bell while it is still screaming to stop it', null, 'Do not touch a spinning bell. Disconnect the battery and wait.'),
        act('tune','Raise D-gain so the hot motor gets more work', null, null, 'A gain change does not fix a bent shaft or a shorted winding.')
      ]
    },
    {
      id:'arm', title:'It will not arm', badge:'Arming flags', xp:80,
      symptom:'The switch does nothing. The goggles say THROTTLE, then later the quad is also sitting nose-up on a rock.',
      detail:'Read the flag. THROTTLE is the stick. ANGLE is the tilt. CALIB means wait, or calibrate the accelerometer if it never clears.',
      state:{battery:true, props:false, hot:false, caption:'Props already off · battery in'},
      order:['flag','stick','level','accel','mode'],
      actions:[
        act('flag','Read the arming flag in the OSD or with status in the CLI',{caption:'Flag read: THROTTLE'}),
        act('stick','Put the throttle stick fully down',{caption:'Throttle under min_check'}),
        act('level','Set the quad level',{caption:'Within the arm angle limit'}),
        act('accel','If it still says the accelerometer is not ready, calibrate it on a flat surface',{caption:'Accelerometer calibrated'}),
        act('mode','Confirm the radio has an ARM mode on a switch',{caption:'ARM mode lives on a switch'}),
        act('spin','Hold the arm switch and raise throttle with the props on, in your hand', null, 'Do not arm a quad in your hand, and do not put props on to debug an arming flag.'),
        act('vtx','Change the video channel', null, null, 'The video channel does not set the THROTTLE flag.')
      ]
    },
    {
      id:'jello', title:'The video is jello', badge:'Smooth picture', xp:80,
      symptom:'The recording wobbles as if the lens were jelly. It started after a tip-over.',
      detail:'Jello is vibration. A bent prop is the first place to look, then a loose or crushed stack.',
      state:{battery:true, props:true, hot:false, caption:'Bent prop still flying'},
      order:['batt','find','stack','swap','hover'],
      actions:[
        act('batt','Land and disconnect the battery',{battery:false, caption:'Battery off'}),
        act('find','Find the bent or chipped blade',{caption:'One blade is bent'}),
        act('stack','Check the stack screws and the soft mount',{caption:'Stack snug, soft mount not crushed'}),
        act('swap','Replace the damaged prop with the same model and the same rotation',{caption:'Matched prop fitted'}),
        act('hover','A short hover to see if the picture is clean',{battery:true, caption:'Test hover'}),
        act('tape','Tape the bent blade and fly the pack out', null, 'A taped bend is still a bend. It will vibrate, and it can leave the hub.'),
        act('gps','Calibrate the compass', null, null, 'Compass error does not gelatinize the video. A vibrating prop does.')
      ]
    },
    {
      id:'novid', title:'No video', badge:'Picture back', xp:80,
      symptom:'The quad is alive in Betaflight and the goggles are black.',
      detail:'Antenna first on an analog transmitter. Then channel or bind, then the camera plug and its voltage.',
      state:{battery:false, props:false, hot:false, caption:'On the bench · antenna in the parts tin'},
      order:['ant','channel','plug','volts','look'],
      actions:[
        act('ant','Fit the antenna before the video transmitter is powered',{caption:'Antenna on'}),
        act('channel','Match the goggle channel, or bind the digital air unit the way its manual says',{caption:'Link matched'}),
        act('plug','Reseat the camera connector',{caption:'Camera lead home'}),
        act('volts','Confirm the camera voltage matches the label',{caption:'Voltage matches the camera'}),
        act('look','Power up and get a picture before you arm',{battery:true, caption:'Picture checked, still disarmed'}),
        act('bare','Power the analog transmitter with no antenna so it stays cooler', null, 'Transmitting with no antenna can burn the video transmitter. The antenna goes on first.'),
        act('bf','Flash Betaflight onto the DJI air unit', null, 'The air unit is not the flight controller. Bind it. Do not flash Betaflight onto it.')
      ]
    }
  ];

  const SOURCES=[
    ['MakeKit, Air:bit 2 build guide (2024 PDF)','10×20 mm coreless motors at 3.7 V (KV is not printed), Gemfan 65 mm CW/CCW props, 1S 3.7 V 800 mAh LiPo, white plug into the grey connector, Micro USB charge on the control board, 3 mm birch airply, five top nylon nuts, red/blue wires CW and black/white CCW, lift-off about 50–60% throttle, “no gyro” means snug those five nuts.','https://www.makekit.no/wp-content/uploads/2024/04/Airbit-Building-and-coding-ENG-1.pdf'],
    ['MakeKit, Air:bit 2 build guide (2023 PDF)','Same aircraft: six layers of birch plywood, pliers on the prop stem only, the blow test for CW/CCW, motors click into wedges, cables through the notches, each motor into the nearest connector.','https://www.makekit.no/wp-content/uploads/2023/01/Airbit-2-Building-and-coding-ENG.pdf'],
    ['Air:bit 2 retailer listings, not the MakeKit PDF','Takeoff weight about 90 g and flight time up to about 7 minutes (ETC HK, Botnroll). The build guide does not print grams, KV, thrust, or top speed. A listed size of 120×110×30 cm does not match a 90 g aircraft with 65 mm props and is not used. Makeblock Airblock is a different drone.','https://www.etchkshop.com/products/air-bit'],
    ['Flight numbers used in the cove','Hover estimate = 90 gf = 0.883 N. Lift-off at about 55% throttle implies max thrust-to-weight about 1.82 if thrust is roughly linear: about 164 gf, 41 gf per motor. Climb estimate (1.82−1)×9.81 ≈ 8 m/s². Top speed is not published; the game uses 3.0 m/s as a classroom estimate. 3.7 V × 0.8 Ah = 2.96 Wh. Seven minutes implies about 25 W average. Map scale stays 38 units/s = 30 mph, so cruise is 8.5 units/s and drain is 0.238 per second for a 7-minute pack. These last figures are estimates or derivations, and the code comment says so.','https://www.makekit.no/wp-content/uploads/2024/04/Airbit-Building-and-coding-ENG-1.pdf'],
    ['Betaflight Motors tab','Mixer, props-in versus props-out, and the motor-direction tool. Props off.','https://betaflight.com/docs/wiki/app/motors-tab'],
    ['Betaflight troubleshooting','Arming flags, including THROTTLE, ANGLE, CALIB, NOPREARM, and RPMFILTER.','https://betaflight.com/docs/wiki/getting-started/troubleshooting'],
    ['Betaflight, multicopter spazzing','Flight-controller orientation, prop direction, motor direction, and motor order.','https://betaflight.com/docs/wiki/guides/current/Multirotor-Spazzing-Out'],
    ['Betaflight Sensors tab','Accelerometer calibration on a flat surface, quad still.','https://betaflight.com/docs/wiki/app/sensors-tab'],
    ['Betaflight 4.2 release notes','Motor protocol disabled until you choose one, accelerometer calibration before arming, stick arming off by default.','https://betaflight.com/docs/wiki/release/Betaflight-4-2-Release-Notes'],
    ['Oscar Liang, flips on takeoff','Prop direction, motor direction, motor order, and screws that touch windings.','https://oscarliang.com/quad-flip-over-issue-fix/'],
    ['Oscar Liang, after a build','Motor-screw check, a short props-off motor test, and motor order.','https://oscarliang.com/things-to-do-after-building-mini-quad/'],
    ['BETAFPV, props out','How reversed motor direction differs from the Betaflight default.','https://support.betafpv.com/hc/en-us/articles/900004741563-Troubleshooting-Know-More-about-Props-Out'],
    ['Rotorama LiPo manual','Storage at 3.80–3.85 V per cell, cool and dry, fire-resistant container.','https://www.rotorama.com/assets/docs/45e2c9d729917ae8f62cf41b6d15435c/43438-1/manual-lipo-en_6acdd61b65e5a.pdf'],
    ['Horizon Hobby SMART battery safety sheet','Balance charge, correct chemistry and cell count, do not charge damaged or hot packs, fire-resistant container, never unattended.','https://www.horizonhobby.com/on/demandware.static/-/Sites-horizon-master/default/Manuals/SMART%20Batteries%20Safety%20Sheet%20Update%20Manual-MULTI.pdf'],
    ['Onyx / Hobbico LiPo care','Storage about 3.6–3.8 V per cell, fireproof container, do not charge a damaged cell.','http://manuals.hobbico.com/onx/onyx-lipo-manual.pdf'],
    ['DJI Mini 3 User Manual','Marked props, replace both blades on that motor from the same package, firmware via DJI Fly or DJI Assistant 2 (Consumer Drones Series).','https://dl.djicdn.com/downloads/DJI_Mini_3/UM/DJI_Mini_3_User_Manual_V1.0_EN.pdf'],
    ['DJI Fly','Official app named by DJI for supported aircraft.','https://www.dji.com/downloads/djiapp/dji-fly']
  ];

  const NOTES={
    airbit:[
      'Air:bit 2 is the MakeKit micro:bit kit. The flight computer is a BBC micro:bit on the Air:bit control board. Makeblock Airblock is a different aircraft.',
      'Motors: 10×20 mm coreless, 3.7 V. The guide does not print a KV. Do not borrow a 2207 / 2400 KV number from a freestyle quad.',
      'Direction, nose at the top: front-left and rear-right are clockwise, red and blue wires. Front-right and rear-left are counter-clockwise, black and white wires.',
      'A motor pushes up into the wedge until it clicks. The cable goes through the notch and into the nearest connector.',
      'Props: Gemfan 65 mm, lettered CW or CCW by the hub. Pliers on the stem only. Never bend a blade. The front-left prop is the CW one.',
      'Battery: 1S 3.7 V 800 mAh. White plug into the grey connector. Charge from the Micro USB on the control board, not the micro:bit.',
      'Frame: 3 mm birch airply, six layers, nylon M3 stack. “no gyro” means snug the five top nuts with the 5.5 mm socket. Countersunk screws are the wrong part.',
      'Lift-off is about 50–60% throttle (the guide). Retailers list about 90 g and about 7 minutes. Thrust, KV, and top speed are not published. The cove estimates hover at 90 gf, max thrust-to-weight about 1.8, climb about 8 m/s², cruise 3.0 m/s, and labels those as estimates.'
    ],
    safety:[
      'Before a motor test in Betaflight, remove every prop, then connect the battery. Do not drain a pack to zero volts to make it “safe.”',
      'A swollen pack is damaged. Do not charge it, even at a lower rate, and do not puncture the foil. Recycle it at a battery drop-off.',
      'A normal hobby LiPo stored for a few weeks should go through the charger’s Storage mode, about 3.8 V per cell, following that pack’s own sheet. Do not leave it full at 4.20 V, and do not store it at 0 V.',
      'Carbon fiber conducts. A motor screw that reaches the windings shorts the motor. An analog video transmitter needs its antenna before it is powered.'
    ],
    tools:[
      'Carbon fiber conducts electricity. A long motor screw that reaches the windings shorts that motor. It can also make a quad flip on liftoff.',
      'Thread locker on a quad is medium blue, on metal-to-metal screws, kept out of bearings and off plastic. Red high-strength locker does not belong in a bearing or on a prop nut.',
      'A motor with no prop on the bench gets a short slow spin so you can see direction. A long full-throttle run with no prop cooks it. Oscar Liang’s bench check is that brief spin.'
    ],
    diagnose:[
      'A quad that flips the instant it lifts has a motor-order or prop-direction mismatch. A compass installed upside down does not cartwheel it off the grass, and the goggle band is a picture problem.',
      'One motor hot, the other three only warm: that corner may have a rough bearing, a bent shaft, or a screw in the windings. The radio timer and the GPS count do not heat one motor.',
      'OSD flag THROTTLE means the throttle stick is above min_check. Put it fully down. It is a stick check from Betaflight’s arming flags, not pit mode and not the prop set.'
    ],
    props:[
      'Default Betaflight, “Motor direction is reversed” off: motors 1 and 4 clockwise, 2 and 3 counterclockwise. Motor 1 is rear-left, 2 front-left, 3 rear-right, 4 front-right. That is the props-in map.',
      'A prop fitted upside down makes little lift. The marked face goes up. The nut being tight does not fix the airfoil.',
      'A chipped prop on a DJI Mini 3: replace both propellers on that motor with two from the same official package. Do not fit 5-inch FPV props, and do not keep flying a chipped blade.'
    ],
    motors:[
      'Feel a bad bearing with the battery off and the prop off, turning the bell by hand. Do not catch a spinning bell, and do not free it with the iron.',
      'Motor screws use the length that cannot reach the windings. The longest screw that starts in the hole is how motors and ESCs get shorted. Leaving the screws out lets the motor leave the arm.',
      'After a replacement motor is bolted on, props stay off and that corner is confirmed in the Motors tab. Do not punch full throttle over concrete, and do not start with a compass calibration.'
    ],
    escs:[
      'DShot is digital. Check direction. Do not calibrate endpoints the way an old analog car ESC is calibrated. Endpoint calibration is for analog protocols such as standard PWM.',
      'One motor that twitches and will not run: check that signal joint, then test it alone with the prop off. Do not reverse the battery plug with pliers, and do not switch the pack to LiHV as a test.',
      'ESC beeps are not one chart for every ESC in the world, and they do not mean the pack is in Storage mode. Power-up tones, then usually a phrase when the ESC hears the flight controller. The chart is that ESC’s manual.'
    ],
    fc:[
      'The arrow on the flight controller should point at the nose, unless you set an alignment and checked it. It does not always point at the rear. A wrong arrow can cause a flip. Betaflight’s spazzing checks start with orientation.',
      'A saved diff all is a note for that board. Do not paste a diff from the internet onto a different target. Pin maps are part of the target.',
      'After a fresh Betaflight 4.2-or-later flash, the motor protocol can be disabled until you choose one, and the accelerometer may need a calibration. It will not arm with no motor protocol selected. Stick arming shipped off, so it is not the recommended default.'
    ],
    video:[
      'An analog video transmitter with no antenna: connect the antenna first. Transmitting with none can burn the output stage. Powering it bare does not keep it cooler, and the antenna is not a GPS part.',
      'Camera power is the voltage printed on the camera. Do not feed every camera from the raw battery leads, and do not take camera power from the radio receiver.',
      'A DJI air unit with no image is bound the way that unit’s manual says. The flight controller is a different computer. Do not flash Betaflight onto the air unit, and do not run an analog ESC calibration to get a picture.'
    ],
    frame:[
      'Thread locker on frame screws is medium blue, on metal screws you may remove later, kept out of bearings. Red high-strength locker does not go inside a bearing, and locker does not go on the blades.',
      'A bent arm points thrust the wrong way and adds vibration. Replace it, or straighten it only if that frame’s manual allows. Matching a bend on the opposite arm doubles the fault. It is not cosmetic.',
      'Tightening carbon: snug. Overtightening cracks carbon. The creak is the material failing. Carbon still needs screws; it just does not want them crushed.'
    ],
    battery:[
      'Full voltage of one normal LiPo cell is 4.20 V. LiHV is a different pack and a higher voltage. 5.00 V is not full, and 3.00 V is not full.',
      'A connector you soldered yourself: confirm polarity with a meter first. Reversed polarity destroys the ESC. Connectors do not always fit only one way, and red is not ground on every brand.',
      'Storage is about 3.8 V per cell. Use Storage mode and that pack’s sheet, which may say 3.6–3.8 V or 3.80–3.85 V. Do not leave it at 4.20 V for a month, and do not drain it to 0 V.'
    ],
    solder:[
      'Solder melts on the heated pad and wire. The iron is the heat source. Melting a blob on the iron and dripping it onto a cold pad does not wet the joint, and pressing harder does not replace heat.',
      'If the copper pad lifts, stop. The board is damaged. More heat is not the repair, and thread locker does not fill the hole.',
      'A joint that looks fine can still crack if a crash can lever the wire. Add strain relief so the pad is not what the wire pulls against.'
    ],
    calibrate:[
      'Accelerometer calibration: set the quad on a level surface, run the calibration, and do not touch it. Do not wave it through the air, and do not calibrate it while it is armed.',
      'Compass calibration, only if a magnetometer is installed: outdoors, away from cars, rebar, and speakers. Not on the steel bench. Most freestyle quads have no compass and do not need one before they can arm.',
      'Stick center in Betaflight is about 1500 µs at rest, with travel roughly 1000 to 2000. Center should not read 0. Endpoints matter.'
    ],
    firmware:[
      'Flash the Betaflight target that matches the board in front of you. A name that is almost the same is still the wrong pin map. Random targets are not a search method.',
      'A DJI Mini 3 is updated with DJI Fly, or DJI Assistant 2 (Consumer Drones Series), following that manual. Not with Betaflight Configurator.',
      'A custom quad with a DJI air unit has two computers. Update the air unit with the Assistant DJI lists for it. Update the flight controller in Betaflight. One flash does not cover both, and the air unit is not the flight controller.'
    ],
    preflight:[
      'Ready to arm means props checked, battery strapped, antennas clear of the props, people clear, and the switch disarmed until you mean to fly. Do not arm in a crowd to see if the props are right, and do not skip the antenna for a short hover.',
      'This academy does not replace local flying rules. You still follow the rules where you are. Night is not automatically fine.',
      'The arm switch stays disarmed while you carry the quad. Arm when it is on the ground and you can disarm again. Stick arming is not the safer default: Betaflight turned it off because an accidental disarm is a crash.'
    ]
  };

  function lesson(id,title,badge,blurb,teach,exampleTitle,example,steps,quiz){
    return {id,title,badge,blurb,teach,exampleTitle,example,steps,quiz};
  }
  function step(t,why){ return {t,why}; }
  function quiz(q,c0,c1,c2,a,why){ return {q,choices:[c0,c1,c2],a,why}; }
  function act(id,label,sets,danger,wrong){ return {id,label,sets:sets||null,danger:danger||'',wrong:wrong||''}; }

  function validateAcademy(){
    const problems=[];
    const ids=new Set();
    LESSONS.forEach(L=>{
      if(ids.has(L.id)) problems.push('dup lesson '+L.id);
      ids.add(L.id);
      if(!L.steps || L.steps.length<4) problems.push('steps '+L.id);
      if(!NOTES[L.id] || NOTES[L.id].length<3) problems.push('notes '+L.id);
      L.quiz.forEach((q,i)=>{ if(q.a<0 || q.a>=q.choices.length) problems.push('quiz '+L.id+' '+i); });
    });
    const did=new Set();
    DRILLS.forEach(d=>{
      if(did.has(d.id)) problems.push('dup drill '+d.id);
      did.add(d.id);
      const have=new Set(d.actions.map(a=>a.id));
      d.order.forEach(id=>{ if(!have.has(id)) problems.push('drill '+d.id+' missing '+id); });
    });
    return problems;
  }

  function load(){
    try{
      const s=JSON.parse(localStorage.getItem(KEY)||'{}');
      return {xp:s.xp|0, lessons:s.lessons||{}, drills:s.drills||{}};
    }catch(e){ return {xp:0,lessons:{},drills:{}}; }
  }
  function save(st){ localStorage.setItem(KEY, JSON.stringify(st)); }
  function award(bucket,id,amount){
    const st=load();
    if(st[bucket][id]) return 0;
    st[bucket][id]=true;
    st.xp+=amount;
    save(st);
    return amount;
  }
  function rankOf(xp){
    let name=RANKS[0][1], next=RANKS[1][0];
    RANKS.forEach((r,i)=>{ if(xp>=r[0]){ name=r[1]; next=RANKS[i+1]?RANKS[i+1][0]:r[0]; } });
    return {name, next};
  }
  function el(tag,cls,text){
    const n=document.createElement(tag);
    if(cls) n.className=cls;
    if(text!=null) n.textContent=text;
    return n;
  }
  function route(){
    const h=(location.hash||'').replace(/^#/,'');
    if(h.indexOf('lesson/')===0) return {view:'lesson', id:h.slice(7)};
    if(h.indexOf('study/')===0) return {view:'study', id:h.slice(6)};
    if(h==='study') return {view:'study', id:''};
    if(h.indexOf('drill/')===0) return {view:'drill', id:h.slice(6)};
    if(h==='sources') return {view:'sources'};
    if(h==='drills') return {view:'drills'};
    return {view:'menu'};
  }

  function chrome(title){
    const app=document.getElementById('app');
    app.replaceChildren();
    const top=el('div','top');
    top.append(el('a','back', title? '← Academy' : '← Back to the cove'));
    top.querySelector('a').href=title?'#menu':'index.html';
    const st=load();
    const rk=rankOf(st.xp);
    const stat=el('div','stat');
    stat.append(el('b',null, st.xp+' XP'), el('span',null, rk.name.toUpperCase()));
    top.append(stat);
    app.append(top);
    return app;
  }

  function renderMenu(){
    const app=chrome('');
    const head=el('header');
    head.append(el('p','kicker','FIELD SCHOOL'), el('h1',null,'Drone Repair Academy'));
    head.append(el('p','sub','Learn to repair a real multirotor. Lessons, a worked example, a hands-on order of work, and a quiz. Then prove it on the bench.'));
    app.append(head);
    const st=load();
    const doneL=Object.keys(st.lessons).length, doneD=Object.keys(st.drills).length;
    const stats=el('div','stats');
    [[doneL+' / '+LESSONS.length,'LESSONS'],[doneD+' / '+DRILLS.length,'BENCH DRILLS'],[rankOf(st.xp).name,'RANK']].forEach(pair=>{
      const s=el('div','stat'); s.append(el('b',null,pair[0]), el('span',null,pair[1])); stats.append(s);
    });
    app.append(stats);
    const bar=el('div','bar'); const fill=el('i');
    const rk=rankOf(st.xp);
    fill.style.width=Math.min(100, Math.round((st.xp/Math.max(rk.next,1))*100))+'%';
    bar.append(fill); app.append(bar);
    const notes=el('a','banner'); notes.href='#study';
    notes.append(el('strong',null,'Field notes'), el('span',null,' Read the sheet for a lesson before you take its quiz. Every question is answered in those notes.'));
    app.append(notes);
    const banner=el('a','banner'); banner.href='#drills';
    banner.append(el('strong',null,'Mini repair bench'), el('span',null,' Five real failures. Do the safe steps in order. A dangerous step ends the attempt.'));
    app.append(banner);
    const grid=el('div','grid');
    LESSONS.forEach((L,i)=>{
      const a=el('a','card'+(st.lessons[L.id]?' done':''));
      a.href='#lesson/'+L.id;
      a.style.animationDelay=(i*30)+'ms';
      a.append(el('span','num', String(i+1).padStart(2,'0')+'  ·  '+(st.lessons[L.id]?L.badge:'NOT EARNED')));
      a.append(el('strong',null,L.title));
      a.append(el('p',null,L.blurb));
      grid.append(a);
    });
    app.append(grid);
    const note=el('p','srcnote');
    note.append(document.createTextNode('Your model\'s manual wins if it disagrees. The cove flies a MakeKit Air:bit 2. Other lessons use Betaflight, Oscar Liang, LiPo maker sheets, and the DJI Mini 3 manual. '));
    const link=el('a',null,'Open the source list'); link.href='#sources'; note.append(link);
    app.append(note);
  }

  function renderSources(){
    const app=chrome('sources');
    app.append(el('p','kicker','SOURCES'), el('h1',null,'Where this came from'));
    app.append(el('p','sub','Short list of the manuals and guides the lessons follow. Hex sizes, menus, and prop hardware differ by model.'));
    const box=el('div','panel src');
    SOURCES.forEach(s=>{
      const a=el('a',null,s[0]); a.href=s[2]; a.target='_blank'; a.rel='noopener';
      const p=el('p'); p.append(a, document.createTextNode(' — '+s[1])); box.append(p);
    });
    app.append(box);
  }

  function renderDrills(){
    const app=chrome('drills');
    const st=load();
    app.append(el('p','kicker','BENCH'), el('h1',null,'Repair simulator'));
    app.append(el('p','sub','Pick the next safe action. The quad on the bench changes as you go. A dangerous action ends the attempt and tells you why.'));
    const grid=el('div','grid');
    DRILLS.forEach(d=>{
      const a=el('a','card'+(st.drills[d.id]?' done':''));
      a.href='#drill/'+d.id;
      a.append(el('span','num', st.drills[d.id]?d.badge:'DRILL'));
      a.append(el('strong',null,d.title));
      a.append(el('p',null,d.symptom));
      grid.append(a);
    });
    app.append(grid);
  }

  function renderLesson(){
    const id=route().id;
    const L=LESSONS.filter(x=>x.id===id)[0];
    const app=chrome('lesson');
    if(!L){ app.append(el('p',null,'That lesson is not on the board.')); return; }
    app.append(el('p','kicker','LESSON'), el('h1',null,L.title), el('p','sub',L.blurb+'  Badge: '+L.badge+'.'));
    const study=el('a','banner'); study.href='#study/'+L.id;
    study.append(el('strong',null,'Field notes for this lesson'), el('span',null,' Read these before the quiz. The questions only ask what the notes cover.'));
    app.append(study);
    const teach=el('div','panel'); teach.append(el('h2',null,'The idea'));
    L.teach.forEach(t=>teach.append(el('p',null,t)));
    app.append(teach);
    const ex=el('div','panel example'); ex.append(el('h2',null,L.exampleTitle));
    L.example.forEach(t=>ex.append(el('p',null,t)));
    app.append(ex);
    const practice=el('div','panel');
    practice.append(el('h2',null,'Do it in order'));
    practice.append(el('p',null,'Tap the steps in the order you would actually do them.'));
    const slots=el('div','slots');
    const chips=el('div','chips');
    const msg=el('p','msg');
    const order=[];
    L.steps.forEach((s,i)=>{
      const b=el('button','chip',s.t); b.type='button'; b.dataset.i=String(i);
      b.addEventListener('click',()=>{
        if(b.disabled) return;
        order.push(i); b.disabled=true; paint();
      });
      chips.append(b);
    });
    const controls=el('div','row');
    const undo=el('button','chip','Undo'); undo.type='button';
    const check=el('button','go','Check order'); check.type='button'; check.id='checkPractice';
    undo.addEventListener('click',()=>{
      const i=order.pop(); if(i==null) return;
      chips.querySelector('[data-i="'+i+'"]').disabled=false; paint();
    });
    let practiceOk=false;
    check.addEventListener('click',()=>{
      if(order.length!==L.steps.length){ msg.className='msg'; msg.textContent='Place every step first.'; return; }
      const bad=order.findIndex((n,i)=>n!==i);
      if(bad===-1){ practiceOk=true; msg.className='msg ok'; msg.textContent='That order will keep the parts and your hands intact.'; }
      else { msg.className='msg'; msg.textContent='Step '+(bad+1)+' should be: '+L.steps[bad].t+' '+L.steps[bad].why; }
      paintFinish();
    });
    controls.append(undo, check);
    practice.append(slots, chips, controls, msg);
    app.append(practice);
    function paint(){
      slots.replaceChildren();
      L.steps.forEach((_,i)=>{
        const placed=order[i];
        const s=el('div','slot'+(placed!=null?' fill':''), (i+1)+'.  '+(placed!=null?L.steps[placed].t:'…'));
        slots.append(s);
      });
    }
    paint();
    for(let i=chips.children.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      chips.append(chips.children[j]);
    }
    const quiz=el('div','panel'); quiz.append(el('h2',null,'Quiz'));
    const pre=el('p',null,'');
    pre.append(document.createTextNode('Study the '));
    const preA=el('a',null,'field notes'); preA.href='#study/'+L.id;
    pre.append(preA, document.createTextNode(' before you answer. Come back when you can teach the sheet to someone else.'));
    quiz.append(pre);
    const picks={};
    L.quiz.forEach((q,qi)=>{
      const box=el('div','q'); box.dataset.a=String(q.a);
      box.append(el('p',null,(qi+1)+'. '+q.q));
      q.choices.forEach((c,ci)=>{
        const b=el('button','choice',c); b.type='button'; b.dataset.c=String(ci);
        b.addEventListener('click',()=>{
          picks[qi]=ci;
          [...box.querySelectorAll('.choice')].forEach(x=>x.classList.remove('on','bad'));
          b.classList.add(ci===q.a?'on':'bad');
          let why=box.querySelector('.msg');
          if(!why){ why=el('p','msg'); box.append(why); }
          if(ci===q.a){ why.className='msg ok'; why.textContent=q.why; }
          else { why.className='msg'; why.textContent='Not that. '+q.why; }
          paintFinish();
        });
        box.append(b);
      });
      quiz.append(box);
    });
    app.append(quiz);
    const fin=el('div','panel');
    const finish=el('button','go','Earn the badge'); finish.type='button'; finish.id='finishLesson'; finish.disabled=true;
    const fmsg=el('p','msg');
    finish.addEventListener('click',()=>{
      const gained=award('lessons', L.id, 100);
      fmsg.className='msg ok';
      fmsg.textContent=gained?('Badge earned: '+L.badge+'. +'+gained+' XP.'):('You already hold '+L.badge+'.');
    });
    fin.append(finish, fmsg);
    app.append(fin);
    function paintFinish(){
      const quizOk=L.quiz.every((q,i)=>picks[i]===q.a);
      finish.disabled=!(practiceOk && quizOk);
    }
  }

  function renderDrill(){
    const id=route().id;
    const D=DRILLS.filter(d=>d.id===id)[0];
    const app=chrome('drill');
    if(!D){ app.append(el('p',null,'That drill is not on the bench.')); return; }
    app.append(el('p','kicker','DRILL'), el('h1',null,D.title));
    app.append(el('p','sub',D.symptom));
    const layout=el('div','drill');
    const bench=el('div','bench');
    const side=el('div');
    side.append(el('p',null,D.detail));
    const acts=el('div','acts'); acts.id='drillActions';
    const msg=el('p','msg');
    layout.append(bench, side);
    side.append(acts, msg);
    app.append(layout);
    let stepN=0, dead=false;
    let state=Object.assign({}, D.state);
    function draw(){
      bench.replaceChildren();
      const q=el('div','quad'+(state.props?'':' bare')+(state.battery?'':' unplugged')+(state.hot?' hot':''));
      q.append(el('i','arm a'), el('i','arm b'), el('i','prop p1'), el('i','prop p2'), el('i','prop p3'), el('i','prop p4'), el('i','body'), el('i','pack'));
      bench.append(q, el('p',null,state.caption));
    }
    function fail(text){
      dead=true; msg.className='msg'; msg.textContent=text;
      acts.replaceChildren();
      const again=el('button','go','Try the drill again'); again.type='button';
      again.addEventListener('click',()=>{ stepN=0; dead=false; state=Object.assign({}, D.state); msg.textContent=''; draw(); drawActs(); });
      acts.append(again);
    }
    function drawActs(){
      if(dead) return;
      acts.replaceChildren();
      if(stepN>=D.order.length){
        const gained=award('drills', D.id, D.xp);
        msg.className='msg ok';
        msg.textContent=(gained?('+'+gained+' XP. '):'Already cleared. ')+'Badge: '+D.badge+'.';
        return;
      }
      D.actions.forEach(a=>{
        const b=el('button','act',a.label); b.type='button'; b.dataset.id=a.id;
        b.addEventListener('click',()=>{
          if(dead) return;
          if(a.danger){ fail(a.danger); return; }
          if(a.id===D.order[stepN]){
            if(a.sets) state=Object.assign({}, state, a.sets);
            stepN++; msg.className='msg ok'; msg.textContent='Good. Next step.';
            draw(); drawActs();
          } else if(a.wrong){
            msg.className='msg'; msg.textContent=a.wrong;
          } else if(D.order.indexOf(a.id)>stepN){
            msg.className='msg'; msg.textContent='That comes later. Do this next: '+D.actions.filter(x=>x.id===D.order[stepN])[0].label;
          } else {
            msg.className='msg'; msg.textContent='Already done, or not part of this repair.';
          }
        });
        acts.append(b);
      });
    }
    draw(); drawActs();
  }

  function renderStudy(){
    const id=route().id;
    const app=chrome('study');
    if(!id){
      app.append(el('p','kicker','FIELD NOTES'), el('h1',null,'Study before the quiz'));
      app.append(el('p','sub','Each sheet is the source for that lesson’s questions. Read it, then open the lesson and take the quiz.'));
      const grid=el('div','grid');
      LESSONS.forEach(L=>{
        const a=el('a','card'); a.href='#study/'+L.id;
        a.append(el('span','num','NOTES'));
        a.append(el('strong',null,L.title));
        a.append(el('p',null,L.blurb));
        grid.append(a);
      });
      app.append(grid);
      return;
    }
    const L=LESSONS.filter(x=>x.id===id)[0];
    if(!L){ app.append(el('p',null,'No field notes under that name.')); return; }
    app.append(el('p','kicker','FIELD NOTES'), el('h1',null,L.title));
    app.append(el('p','sub','Gather this before the quiz. The lesson link is at the bottom.'));
    const box=el('div','panel');
    const list=el('ul','notes');
    (NOTES[L.id]||[]).forEach(t=>list.append(el('li',null,t)));
    box.append(list);
    app.append(box);
    const go=el('a','banner'); go.href='#lesson/'+L.id;
    go.append(el('strong',null,'Back to the lesson'), el('span',null,' Practice the order of work, then take the quiz.'));
    app.append(go);
  }

  function render(){
    const r=route();
    if(r.view==='lesson') renderLesson();
    else if(r.view==='study') renderStudy();
    else if(r.view==='drill') renderDrill();
    else if(r.view==='drills') renderDrills();
    else if(r.view==='sources') renderSources();
    else renderMenu();
  }

  window.Academy={validate:validateAcademy, lessonCount:LESSONS.length, drillCount:DRILLS.length};
  document.addEventListener('DOMContentLoaded', ()=>{
    const problems=validateAcademy();
    if(problems.length) console.error(problems.join('\n'));
    render();
  });
  window.addEventListener('hashchange', render);
})();
