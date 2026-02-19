
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

    valueOf(a3, a4, a5) {

        a4 ?? a4;

        a5 ?? a5;

        for (let i = 0; i < 100; i++) {

            [802918.5531820734,2.2250738585072014e-308,574.6615183906042,Infinity,0.26194313989627793,1000000.0];

            [0.272701456661135,-280.9285733800384];

            [-985.460346432563,71994.94442697195,731.5863000774818,1000000000000.0];

        }

    }

}

const v11 = new C1();
FuzzerInjectionPoint(13);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    const v17 = this.constructor;

    try { new v17(v11, v11); } catch (e) {}

    a15 >>> a15;

}
FuzzerInjectionPoint(19);
new F12();