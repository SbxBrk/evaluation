
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        this.console.trace();
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new Promise(f2);
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = [338285533,256,-3754,1073741823,536870888];
FuzzerInjectionPoint(10);
const v11 = %WasmStruct();
FuzzerInjectionPoint(11);
v10.some(f0, v11);
FuzzerInjectionPoint(12);