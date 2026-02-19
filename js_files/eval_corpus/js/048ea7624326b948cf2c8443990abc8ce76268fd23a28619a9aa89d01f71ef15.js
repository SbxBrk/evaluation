
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        this.valueOf = a3;
FuzzerInjectionPoint(5);
        const v5 = constructor(constructor, f2, constructor);
FuzzerInjectionPoint(6);
        function f6(a7) {
FuzzerInjectionPoint(7);
            return F0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v5.valueOf = f6;
FuzzerInjectionPoint(10);
        delete this.valueOf;
FuzzerInjectionPoint(11);
        return f2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2(this);
FuzzerInjectionPoint(14);
    f2(F0);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);