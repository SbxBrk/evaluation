
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 ?? a3;
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = C5.call("x2Ik", Uint8ClampedArray, v4, "x2Ik"); } catch (e) {}
FuzzerInjectionPoint(7);
    v6 ?? v6;
FuzzerInjectionPoint(8);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(9);
            let v10 = 10;
FuzzerInjectionPoint(10);
            v10++;
FuzzerInjectionPoint(11);
            return [0, v10];
FuzzerInjectionPoint(12);
        })();

        (() => {
FuzzerInjectionPoint(14);
            const v14 = i12 < i13;
FuzzerInjectionPoint(15);
            v14 || v14;
FuzzerInjectionPoint(16);
            return v14;
FuzzerInjectionPoint(17);
        })();

        (() => {
FuzzerInjectionPoint(19);
            i13 >>> i13;
FuzzerInjectionPoint(20);
            let v20 = i12++ >= "x2Ik";
FuzzerInjectionPoint(21);
            const v21 = v20++;
FuzzerInjectionPoint(22);
            v21 !== v21;
FuzzerInjectionPoint(23);
            let v23 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(24);
            i13--;
FuzzerInjectionPoint(25);
        })()) {
FuzzerInjectionPoint(26);
        const v27 = 256 instanceof Uint8ClampedArray;
FuzzerInjectionPoint(27);
        v27 && v27;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f2(Uint8ClampedArray);
FuzzerInjectionPoint(31);
f2();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(33);
f2("x2Ik");