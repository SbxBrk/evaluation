
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(64);
FuzzerInjectionPoint(2);
class C5 {

    get c() {
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            return f7;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        let v8 = undefined;
FuzzerInjectionPoint(8);
        [v8,f7,...BigInt64Array] = f7;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new BigInt64Array(127);
FuzzerInjectionPoint(12);
-[4294967297];
FuzzerInjectionPoint(13);
function f14(a15, a16) {
FuzzerInjectionPoint(14);
    return { b: WeakSet, ...a16 };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try {
FuzzerInjectionPoint(17);
const t0 = "a";
FuzzerInjectionPoint(18);
t0(false);
FuzzerInjectionPoint(19);
} catch (e) {}
FuzzerInjectionPoint(20);
("function").normalize("NFD");
FuzzerInjectionPoint(21);
new BigUint64Array(5);
FuzzerInjectionPoint(22);
function f26(a27, a28) {
FuzzerInjectionPoint(23);
    return a27;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
(64).toPrimitive;
FuzzerInjectionPoint(26);
const v31 = new BigUint64Array(5);
FuzzerInjectionPoint(27);
const v32 = { ...v31 };