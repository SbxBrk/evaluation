
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F1();
FuzzerInjectionPoint(5);
class C4 {

    o(a6) {
FuzzerInjectionPoint(7);
        let v7 = 0;
FuzzerInjectionPoint(8);
        while ((() => {
FuzzerInjectionPoint(9);
                const v9 = v7 < 30271;
FuzzerInjectionPoint(10);
                const v11 = {

                    valueOf() {
FuzzerInjectionPoint(12);
                        return v9;
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
                return v9;
FuzzerInjectionPoint(16);
            })()) {
FuzzerInjectionPoint(17);
            v3 || a6;
FuzzerInjectionPoint(18);
            v7++;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v14 = new C4();
FuzzerInjectionPoint(23);
v14.o();