
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #a;

    get f() {
FuzzerInjectionPoint(4);
        super["test"];
FuzzerInjectionPoint(5);
        super.e >>>= 9007199254740990;
FuzzerInjectionPoint(6);
        new sticky(127);
FuzzerInjectionPoint(7);
        new Float64Array(536870888);
FuzzerInjectionPoint(8);
        new BigInt64Array(536);
FuzzerInjectionPoint(9);
        return 9007199254740990;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
const v16 = new C3();
FuzzerInjectionPoint(14);
let v17 = new C3();
FuzzerInjectionPoint(15);
const t14 = "test";
FuzzerInjectionPoint(16);
t14[3] = -2.0;
FuzzerInjectionPoint(17);
v17 ||= v17;
FuzzerInjectionPoint(18);
const v28 = new Uint16Array(186, -268435456n);
FuzzerInjectionPoint(19);
class C30 extends Uint8ClampedArray {

    constructor(a32, a33) {
FuzzerInjectionPoint(21);
        super(v28);
FuzzerInjectionPoint(22);
        function f34() {
FuzzerInjectionPoint(23);
            try {
FuzzerInjectionPoint(24);
                ("test").indexOf(C3);
FuzzerInjectionPoint(25);
            } catch(e36) {
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            v17[1.0] = Uint16Array;
FuzzerInjectionPoint(28);
            function f37(a38) {
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            f37(a33, v17, v16);
FuzzerInjectionPoint(31);
            return C30;
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        f34();
FuzzerInjectionPoint(34);
        f34();
FuzzerInjectionPoint(35);
        %OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(36);
        f34();
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
const v44 = new C30(Uint8ClampedArray, 186);
FuzzerInjectionPoint(40);
new C30(v44, v44);