
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = `
FuzzerInjectionPoint(4);
        [2.2250738585072014e-308,[148355.1364133472,620.2615418848627,1.7976931348623157e+308,-1.4288947467947892,-1000.0,-760546.0492998259,1000.0,1.0457749608685907e+308,0.0],1.623290366045456e+308,this];
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    try { JSON.parse(v2); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);