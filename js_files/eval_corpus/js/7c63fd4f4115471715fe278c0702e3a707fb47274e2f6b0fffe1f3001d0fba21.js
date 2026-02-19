
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1];
FuzzerInjectionPoint(2);
const v2 = [-1,-1,-7,-33065,-65536,-2];
FuzzerInjectionPoint(3);
[4294967296,4,536870912,1073741824];
FuzzerInjectionPoint(4);
const v5 = [-887802.3776460085,74800.37122380477,-1000000.0,9.819569110501303e+307,-2.220446049250313e-16];
FuzzerInjectionPoint(5);
const v6 = [-3.0,471.4908792141682,0.5513215850847923,-127240.01743718842,-8.504898702372992e+307,-7.418719269635396,-4.88380602595992];
FuzzerInjectionPoint(6);
try { new v6(v2, v1); } catch (e) {}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    Array.name;
FuzzerInjectionPoint(11);
    function f12(a13) {
FuzzerInjectionPoint(12);
        a13 ?? a13;
FuzzerInjectionPoint(13);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C9 });
FuzzerInjectionPoint(14);
        return Array;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
    f12().isArray(v5);
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
f8();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(23);
f8();