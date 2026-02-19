
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-25701,1354797175];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v3, "constructor", { configurable: true, get: f4 });
FuzzerInjectionPoint(8);
    v3[1];
FuzzerInjectionPoint(9);
    const v6 = {};
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        v0.filter(a2);
FuzzerInjectionPoint(12);
    } catch(e8) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v10 = new Proxy(v3, v6);
FuzzerInjectionPoint(15);
    v10.pop(v0);
FuzzerInjectionPoint(16);
    return f1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v12 = f1(f1);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
v12();
FuzzerInjectionPoint(21);