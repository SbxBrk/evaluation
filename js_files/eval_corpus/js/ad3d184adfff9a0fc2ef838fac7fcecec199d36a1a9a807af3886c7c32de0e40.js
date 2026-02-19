
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.2420664389641336,0.43618359477105817,1.0,-1.7976931348623157e+308,-1000000000000.0,-1000.0,7.190019563868123e+307];
FuzzerInjectionPoint(2);
const v1 = [-1.3544825577344762e+307,1000.0,-137.34978890060836,-339.11969139460814,374139.9493573592];
FuzzerInjectionPoint(3);
class C3 extends Set {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        super(v0);
FuzzerInjectionPoint(6);
        a6[0] = a5;
FuzzerInjectionPoint(7);
        for (let v7 = 0; v7 < 25; v7++) {
FuzzerInjectionPoint(8);
            v1["p" + v7] = v7;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C3(v1, Set);
FuzzerInjectionPoint(13);
new C3(v1, v1);