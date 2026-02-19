
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Number;
FuzzerInjectionPoint(2);
const v3 = new t0(ArrayBuffer);
FuzzerInjectionPoint(3);
const v5 = Array();
FuzzerInjectionPoint(4);
v5[76] = v3;
FuzzerInjectionPoint(5);
const v9 = {

    get f() {
FuzzerInjectionPoint(7);
        JSON.stringify(v5, v5);
FuzzerInjectionPoint(8);
        return v3;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v10 = { ...v9 };