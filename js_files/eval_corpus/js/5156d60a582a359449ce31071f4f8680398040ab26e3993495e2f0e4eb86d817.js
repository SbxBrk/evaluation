
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(696170010);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(1668);
FuzzerInjectionPoint(3);
new Uint8Array(9);
FuzzerInjectionPoint(4);
class C12 extends Uint32Array {

    constructor(a14, a15, a16) {
FuzzerInjectionPoint(6);
        super(1668, a16);
FuzzerInjectionPoint(7);
    }

    #c;

    #m(a21, a22, a23, a24) {
FuzzerInjectionPoint(10);
        const v25 = a22.length;
FuzzerInjectionPoint(11);
        super[9] = 9;
FuzzerInjectionPoint(12);
        let v26;
FuzzerInjectionPoint(13);
        try { v26 = v5.toSorted(a24); } catch (e) {}
FuzzerInjectionPoint(14);
        %VerifyType(v26);
FuzzerInjectionPoint(15);
        return v25;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v27 = new C12("jBSz9", Uint32Array, 9);
FuzzerInjectionPoint(19);
new C12("undefined", v27, 9, v27, v2);
FuzzerInjectionPoint(20);
new C12("undefined", v2, 9);
FuzzerInjectionPoint(21);
class C30 {

    static n(a32) {
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
Math.atanh([-23800,C30,1668,-23800]);
FuzzerInjectionPoint(26);
Math.log10();
FuzzerInjectionPoint(27);
Math.random();
FuzzerInjectionPoint(28);
Math.sinh(1904814888);