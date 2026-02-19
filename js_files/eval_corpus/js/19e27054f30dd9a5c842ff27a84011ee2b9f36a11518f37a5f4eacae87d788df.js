
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v6 = [0.23447543093306,-1.1331787258489516,-2.0,0.4980565166996248,2.2250738585072014e-308,2.4421252311334734e+307,-855534.7188129753,-0.0];
FuzzerInjectionPoint(5);
    v6.fill(3237);
FuzzerInjectionPoint(6);
    const v10 = new BigInt64Array(6);
FuzzerInjectionPoint(7);
    Object.defineProperty(v10, 0, { writable: true, configurable: true, enumerable: true, value: v6.join(1073741825) });
FuzzerInjectionPoint(8);
    v10["sort"]();
FuzzerInjectionPoint(9);
    return C0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
C0.valueOf = f1;
FuzzerInjectionPoint(12);
C0.valueOf(f1, f1, C0);