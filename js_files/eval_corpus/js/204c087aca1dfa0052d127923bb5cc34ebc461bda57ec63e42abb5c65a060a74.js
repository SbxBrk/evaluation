
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Uint16Array(1760);
FuzzerInjectionPoint(4);
try { BigInt64Array(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(5);
const v8 = new BigInt64Array(2564);
FuzzerInjectionPoint(6);
function F9() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = new F9();
FuzzerInjectionPoint(10);
class C12 {

    o(a14) {
FuzzerInjectionPoint(12);
        let v15 = 0;
FuzzerInjectionPoint(13);
        for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(14);
            v15 < 30271;
FuzzerInjectionPoint(15);
            v11 || a14;
FuzzerInjectionPoint(16);
            v15++;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v20 = new C12();
FuzzerInjectionPoint(21);
v20.o();
FuzzerInjectionPoint(22);
function f23(a24, a25) {
FuzzerInjectionPoint(23);
    a24[1] = a24;
FuzzerInjectionPoint(24);
    const v26 = {};
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
try { f23(v8); } catch (e) {}
FuzzerInjectionPoint(27);
Symbol.description;
FuzzerInjectionPoint(28);
function f31(a32, a33) {
FuzzerInjectionPoint(29);
    a32 & a32;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
Uint8Array.length = Uint8Array;
FuzzerInjectionPoint(32);
const v37 = new Uint8Array();
FuzzerInjectionPoint(33);
v37.find(f31);