
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = [148355.1364133472,620.2615418848627,1.7976931348623157e+308,-1.4288947467947892,-1000.0,-760546.0492998259,1000.0,1.0457749608685907e+308,0.0];
FuzzerInjectionPoint(5);
const v12 = {

    get a() {
FuzzerInjectionPoint(7);
        return [[1e-15,v2,1.623290366045456e+308,[this]]];
FuzzerInjectionPoint(8);
    },

    __proto__: v1,

    get arguments() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v13 = { ...v12 };