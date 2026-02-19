
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [148355.1364133472,620.2615418848627,1.7976931348623157e+308,-1.4288947467947892,-1000.0,-760546.0492998259,1000.0,1.0457749608685907e+308,0.0];
FuzzerInjectionPoint(2);
const v10 = {

    get a() {
FuzzerInjectionPoint(4);
        return [[1e-15,v0,1.623290366045456e+308,[this]]];
FuzzerInjectionPoint(5);
    },

    get matchAll() {
FuzzerInjectionPoint(7);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(8);
        return 1e-15;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v11 = { ...v10 };