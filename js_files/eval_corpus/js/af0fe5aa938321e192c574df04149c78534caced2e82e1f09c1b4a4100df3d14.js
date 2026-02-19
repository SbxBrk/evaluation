
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f8(a9, a10, a11) {
FuzzerInjectionPoint(2);
    await Set;
FuzzerInjectionPoint(3);
    return a9;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v14 = f8(6, 1972, 6).constructor;
FuzzerInjectionPoint(6);
try { new v14(); } catch (e) {}
FuzzerInjectionPoint(7);
class C19 {

    m(a21, a22) {
FuzzerInjectionPoint(9);
        let {"g":v23,} = this;
FuzzerInjectionPoint(10);
    }

}