
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Map {

    valueOf(a4, a5, a6) {
FuzzerInjectionPoint(3);
        a5 ?? a5;
FuzzerInjectionPoint(4);
        a6 ?? a6;
FuzzerInjectionPoint(5);
        let v9 = 0;
FuzzerInjectionPoint(6);
        while (v9 < 5) {
FuzzerInjectionPoint(7);
            [802918.5531820734,2.2250738585072014e-308,574.6615183906042,Infinity,0.26194313989627793,1000000.0];
FuzzerInjectionPoint(8);
            [0.272701456661135,-280.9285733800384];
FuzzerInjectionPoint(9);
            [-985.460346432563,71994.94442697195,731.5863000774818,1000000000000.0];
FuzzerInjectionPoint(10);
            v9++;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return -1.0;

    }

}
FuzzerInjectionPoint(15);
const v16 = new C2();
FuzzerInjectionPoint(16);
function F17(a19, a20, a21) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    const v22 = this.constructor;
FuzzerInjectionPoint(19);
    try { new v22(v16, v16); } catch (e) {}
FuzzerInjectionPoint(20);
    a20 >>> a20;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F17();