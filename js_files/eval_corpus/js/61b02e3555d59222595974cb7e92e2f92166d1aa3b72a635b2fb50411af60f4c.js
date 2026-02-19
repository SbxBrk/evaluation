
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Array(5);
FuzzerInjectionPoint(2);
new Float32Array(256);
FuzzerInjectionPoint(3);
new Uint32Array(12);
FuzzerInjectionPoint(4);
new Int8Array(10);
FuzzerInjectionPoint(5);
function f16(a17) {
FuzzerInjectionPoint(6);
    function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f25(a26) {
FuzzerInjectionPoint(10);
        function f27(a28, a29) {
FuzzerInjectionPoint(11);
            return a29;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v31 = new Promise(f27);
FuzzerInjectionPoint(14);
        v31.then(f27);
FuzzerInjectionPoint(15);
        function f33(a34, a35) {
FuzzerInjectionPoint(16);
            return a34;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        v31.constructor = f33;
FuzzerInjectionPoint(19);
        v31.then(f27);
FuzzerInjectionPoint(20);
        return Promise;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f25(f25(f25));
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(24);
    f25();
FuzzerInjectionPoint(25);
    return Reflect.construct(Uint16Array, Reflect, F18, Reflect, Uint16Array);
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f16();
FuzzerInjectionPoint(28);
f16();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(30);
f16();
FuzzerInjectionPoint(31);