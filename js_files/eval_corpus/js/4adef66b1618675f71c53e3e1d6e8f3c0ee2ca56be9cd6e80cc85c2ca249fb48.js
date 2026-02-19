
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v6 = i4 < i5;
FuzzerInjectionPoint(5);
            v6 && v6;
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            new Date(i5);
FuzzerInjectionPoint(10);
            i5--;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
        [Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851];
FuzzerInjectionPoint(13);
        ("major").sup();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0());
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();