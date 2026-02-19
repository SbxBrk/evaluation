
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    C2.length = C2;
FuzzerInjectionPoint(5);
    let v3;
FuzzerInjectionPoint(6);
    try { v3 = C2.call(); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(8);
            0 - 0;
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            const v9 = i7 < i8;
FuzzerInjectionPoint(13);
            function f10() {
FuzzerInjectionPoint(14);
                const v12 = constructor.bind;
FuzzerInjectionPoint(15);
                try { v12(constructor); } catch (e) {}
FuzzerInjectionPoint(16);
                return f0;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            f10();
FuzzerInjectionPoint(19);
            f10();
FuzzerInjectionPoint(20);
            f10();
FuzzerInjectionPoint(21);
            return v9;
FuzzerInjectionPoint(22);
        })();

        i7++, i8--) {
FuzzerInjectionPoint(24);
        i8++;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return v3;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0(f0);