
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 2147483649;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
for (let [i15, i16] = (() => {
FuzzerInjectionPoint(8);
        new BigUint64Array(1073741825);
FuzzerInjectionPoint(9);
        return [0, 10];
FuzzerInjectionPoint(10);
    })();

    i16;

    i16--) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(15);
    function f24(a25) {
FuzzerInjectionPoint(16);
        const v30 = Array(43280);
FuzzerInjectionPoint(17);
        const v31 = { __proto__: v30 };
FuzzerInjectionPoint(18);
        const v33 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(19);
        v33.flavor = v3;
FuzzerInjectionPoint(20);
        gc(v33);
FuzzerInjectionPoint(21);
        return "minor";
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f24();
FuzzerInjectionPoint(24);
    f24();
FuzzerInjectionPoint(25);
}