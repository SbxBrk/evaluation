
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(1007);
FuzzerInjectionPoint(2);
const v10 = [2093289100,127,1034543053,256,1572481309,129,435449558,1197506727,292118752,-4294967296];
FuzzerInjectionPoint(3);
for (let v13 = 0; v13 < 32; v13++) {
FuzzerInjectionPoint(4);
    v10["p" + v13] = v13;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
for (const v23 in v4) {
FuzzerInjectionPoint(7);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        this.f = v23;
FuzzerInjectionPoint(10);
        this.b = 9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new F24();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);