
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        constructor(a6) {

            let v7 = 0;

            while ((() => {

                    const v9 = v7 < 30271;

                    this.f = 536870887;

                    return v9;

                })()) {

                v7++;

            }

        }

    }
FuzzerInjectionPoint(14);
    new C4(f0);
FuzzerInjectionPoint(15);
    const v13 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(16);
    try { v13.reduce(a2); } catch (e) {}
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0, f0);