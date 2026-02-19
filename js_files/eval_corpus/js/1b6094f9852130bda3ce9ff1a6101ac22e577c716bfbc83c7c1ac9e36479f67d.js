
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-185.5587484991214,-1.7976931348623157e+308,-737671.8175119563,1e-15,-2.2250738585072014e-308,-753150.6778167245,-1.7976931348623157e+308,-0.0,1.7976931348623157e+308,-265241.3586289142];
FuzzerInjectionPoint(2);
const v1 = [-397231.79953260755,-0.7141493465562263,88591.8202137663,-3.0,-260.87179757137767,1000000000000.0,1000000000.0,-1.7976931348623157e+308,-1000.0,-4.0];
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(7);
        a7.toString();
FuzzerInjectionPoint(8);
        gc();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
C3.d = C3;
FuzzerInjectionPoint(12);
new C3(v0, C2, v1);
FuzzerInjectionPoint(13);
new C3(v1, C3, v0);