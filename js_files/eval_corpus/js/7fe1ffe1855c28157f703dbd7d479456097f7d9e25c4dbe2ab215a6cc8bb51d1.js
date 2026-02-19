
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.d8;
FuzzerInjectionPoint(2);
/W(?:ab)?/d.exec();
FuzzerInjectionPoint(3);
const v4 = v1.debugger;
FuzzerInjectionPoint(4);
v4.disable();
FuzzerInjectionPoint(5);
v4.enable();
FuzzerInjectionPoint(6);