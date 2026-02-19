
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const v4 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(4);
            let v6;
FuzzerInjectionPoint(5);
            try { v6 = Reflect.construct(f3, Reflect, v4); } catch (e) {}
FuzzerInjectionPoint(6);
            const v7 = [v6,v6,v6,v6];
FuzzerInjectionPoint(7);
            v4.copyWithin;
FuzzerInjectionPoint(8);
            v7[5] = Uint32Array;
FuzzerInjectionPoint(9);
            return [v6, 10];
FuzzerInjectionPoint(10);
        })();

        i10 === i10, i10;

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();