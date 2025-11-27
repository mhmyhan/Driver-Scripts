//-----------------
// 1. driver setup

// get the api's entry point
var maxm = require("midiremote_api_v1");

// create the device driver main object
var deviceDriver = maxm.makeDeviceDriver(
    "maxm", 
    "ToneAssistant", 
    "MaxM Tone Assistant Device Driver"
);

// create3 objects representing the hardware's midi ports
var midiInput = deviceDriver.mPorts.makeMidiInput();
var midiOutput = deviceDriver.mPorts.makeMidiOutput();

// define all possible namings the devices' MIDI ports could have
deviceDriver.makeDetectionUnit().detectPortPair(midiInput, midiOutput)
    .expectInputNameEquals( "ToneAssistant In")
    .expectOutputNameEquals("ToneAssistant Out");
deviceDriver.makeDetectionUnit().detectPortPair(midiInput, midiOutput)
    .expectInputNameEquals( "ToneAssistant (MIDI IN)")
    .expectOutputNameEquals("ToneAssistant (MIDI OUT)");

//----------------------------------------------------------------
// 2. surface Layout - create control elements and midi bindings
//----------------------------------------------------------------

// create a control element representing the hardware's surface
var knob1 = deviceDriver.mSurface.makeKnob(0, 0, 1, 1.5);
var knob2 = deviceDriver.mSurface.makeKnob(1, 0, 1, 1.5);
var knob3 = deviceDriver.mSurface.makeKnob(2, 0, 1, 1.5)
var knob4 = deviceDriver.mSurface.makeKnob(3, 0, 1, 1.5)

// bind midi ports to surface elements
knob1.mSurfaceValue.mMidiBinding
    .setInputPort(midiInput)
    .setOutputPort(midiOutput)
    .bindToControlChange(0, 21) // channel 0, cc 21
;

knob2.mSurfaceValue.mMidiBinding
    .setInputPort(midiInput)
    .setOutputPort(midiOutput)
    .bindToControlChange(0, 22) // channel 0, cc 22
;

knob3.mSurfaceValue.mMidiBinding
    .setInputPort(midiInput)
    .setOutputPort(midiOutput)
    .bindToControlChange(0, 23) // channel 0, cc 23
;

knob4.mSurfaceValue.mMidiBinding
    .setInputPort(midiInput)
    .setOutputPort(midiOutput)
    .bindToControlChange(0, 24) // channel 0, cc 24
;

// Host Mapping - create mapping pages and host bindings

// create at least one mapping page
var page = deviceDriver.mMapping.makePage("Example Page");

// Create host for accessing objects
var hostSelectedTrackChannel = page.mHostAccess.mTrackSelection.mMixerChannel;

// bind surface elements to host accessing object values
page.makeValueBinding(knob1.mSurfaceValue, hostSelectedTrackChannel.mValue.mVolume);
page.makeValueBinding(knob2.mSurfaceValue, hostSelectedTrackChannel.mSends.getByIndex(0).mLevel);
page.makeValueBinding(knob3.mSurfaceValue, hostSelectedTrackChannel.mSends.getByIndex(1).mLevel);
page.makeValueBinding(knob4.mSurfaceValue, hostSelectedTrackChannel.mSends.getByIndex(2).mLevel);