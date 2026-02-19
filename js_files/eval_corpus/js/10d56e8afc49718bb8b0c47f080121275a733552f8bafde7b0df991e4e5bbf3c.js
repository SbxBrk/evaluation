
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [584361.3252600282,0.47151927613380007,-1000.0,3.0,-1.7976931348623157e+308,1000.0];
FuzzerInjectionPoint(2);
const v1 = [-116719.70005562599,-1000000000.0];
FuzzerInjectionPoint(3);
const v2 = [0.0,-1000000.0,247.223456888976,0.9916189886097762,1000000000.0,0.9204158030847135,0.15425955237426392,1000000000000.0,5.0];
FuzzerInjectionPoint(4);
v2[3252] = v0;
FuzzerInjectionPoint(5);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(7);
        function f6(a7) {
FuzzerInjectionPoint(8);
            return v0;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(this, "p26", { set: f6 });
FuzzerInjectionPoint(11);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(12);
            this["p" + v8] = v8;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C3(v0);
FuzzerInjectionPoint(17);
new C3(v1);
FuzzerInjectionPoint(18);
class C14 extends C3 {

    constructor(a16, a17, a18, a19) {
FuzzerInjectionPoint(20);
        a18[2567] = Date;
FuzzerInjectionPoint(21);
        super();
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
new C14(v1, C3, v2);