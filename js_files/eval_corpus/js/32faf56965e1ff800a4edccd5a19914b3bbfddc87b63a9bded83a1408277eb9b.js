
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    async function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        try { a6.call(f1, Set, 127); } catch (e) {}
FuzzerInjectionPoint(4);
        const v8 = await Set;
FuzzerInjectionPoint(5);
        try { v8.call(127, v8, f3); } catch (e) {}
FuzzerInjectionPoint(6);
        return Set;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = f3();
FuzzerInjectionPoint(9);
    v10.then();
FuzzerInjectionPoint(10);
    v10.then(f3);
FuzzerInjectionPoint(11);
    let v14 = ~Math;
FuzzerInjectionPoint(12);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(13);
        v14 += 127;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
Symbol[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(20);
const v20 = {

    [Symbol]() {
FuzzerInjectionPoint(22);
    },

};