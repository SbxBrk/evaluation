
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
        return -2147483649n;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C10 {

    }
FuzzerInjectionPoint(9);
    C10.d = BigUint64Array;
FuzzerInjectionPoint(10);
    const v12 = C10.toString().codePointAt();
FuzzerInjectionPoint(11);
    C10.d = C10;
FuzzerInjectionPoint(12);
    const v13 = C10.apply;
FuzzerInjectionPoint(13);
    v13.g = v12;
FuzzerInjectionPoint(14);
    v13 ?? v13;
FuzzerInjectionPoint(15);
    try { C10(); } catch (e) {}
FuzzerInjectionPoint(16);
    try { (8n).keys(); } catch (e) {}
FuzzerInjectionPoint(17);
    const t16 = -3.368295589687382e+307;
FuzzerInjectionPoint(18);
    t16[0] = -3.368295589687382e+307;
FuzzerInjectionPoint(19);
    const v18 = new Map();
FuzzerInjectionPoint(20);
    try { v18(); } catch (e) {}
FuzzerInjectionPoint(21);
    const v20 = v18.get();
FuzzerInjectionPoint(22);
    v20 ?? v20;
FuzzerInjectionPoint(23);
    v20 ?? v20;
FuzzerInjectionPoint(24);
    const v23 = [65536];
FuzzerInjectionPoint(25);
    v23 < "function";
FuzzerInjectionPoint(26);
    v23.every(f8);
FuzzerInjectionPoint(27);
    v23[0] = v23;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f6();
FuzzerInjectionPoint(30);
const v27 = f6();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(32);
f6(v27);