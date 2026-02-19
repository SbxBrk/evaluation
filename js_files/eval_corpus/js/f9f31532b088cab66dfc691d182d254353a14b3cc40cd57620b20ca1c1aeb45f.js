
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint32Array("o", 3, "o"); } catch (e) {}
FuzzerInjectionPoint(2);
Uint32Array[1];
FuzzerInjectionPoint(3);
class C5 {

    static {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
function F7() {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    for (let v12 = 0; v12 < 100; v12++) {
FuzzerInjectionPoint(12);
        ("63515").constructor.fromCodePoint("63515").padStart("63515").toLowerCase();
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
F7[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(16);
function F20() {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    function f22() {
FuzzerInjectionPoint(19);
        class C23 {

            static [F7] = f22;

        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f22();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F20();