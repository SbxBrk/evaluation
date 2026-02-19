
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[3,30513];
FuzzerInjectionPoint(2);
[-4294967296,-536870912,-2,2147483649,-10];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [536870912,4];
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = v5.every(); } catch (e) {}
FuzzerInjectionPoint(7);
    Object.defineProperty(v5, 7, { configurable: true, enumerable: true, value: v5 });
FuzzerInjectionPoint(8);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(9);
            function f8(a9) {
FuzzerInjectionPoint(10);
                return v6;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return [0, 10];
FuzzerInjectionPoint(13);
        })();

        -i12, i11;

        ) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    try { v5.forEach("maxByteLength"); } catch (e) {}
FuzzerInjectionPoint(18);
    return "maxByteLength";
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();