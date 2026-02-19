
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
class C3 {

    o(a5) {
FuzzerInjectionPoint(7);
        let v6 = 0;
FuzzerInjectionPoint(8);
        function F7(a9, a10, a11) {
FuzzerInjectionPoint(9);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            this.__defineGetter__(a11, a5);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        while ((() => {
FuzzerInjectionPoint(13);
                const v14 = v6 < 30271;
FuzzerInjectionPoint(14);
                !v14;
FuzzerInjectionPoint(15);
                return v14;
FuzzerInjectionPoint(16);
            })()) {
FuzzerInjectionPoint(17);
            v2 || a5;
FuzzerInjectionPoint(18);
            v6++;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v18 = new C3();
FuzzerInjectionPoint(23);
v18.o();