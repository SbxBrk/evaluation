
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const t0 = constructor().load;
FuzzerInjectionPoint(3);
t0();
FuzzerInjectionPoint(4);
new Uint8ClampedArray(458);
FuzzerInjectionPoint(5);
const v10 = /3P/mdvsgi;
FuzzerInjectionPoint(6);
v10.g = v10;
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    let v12 = [536870912,4];
FuzzerInjectionPoint(9);
    v12--;
FuzzerInjectionPoint(10);
    function f14(a15) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v16 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(13);
    [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(14);
    Symbol.isConcatSpreadable;
FuzzerInjectionPoint(15);
    v16[Symbol] = f14;
FuzzerInjectionPoint(16);
    const v21 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(17);
    f14();
FuzzerInjectionPoint(18);
    const v30 = {

        m(a24, a25, a26) {
FuzzerInjectionPoint(20);
            function f27() {
FuzzerInjectionPoint(21);
                a24[Symbol];
FuzzerInjectionPoint(22);
                return a25;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            Object.defineProperty(Symbol, "g", { enumerable: true, get: f27, set: BigUint64Array });
FuzzerInjectionPoint(25);
            v21();
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    try { v30.m(); } catch (e) {}
FuzzerInjectionPoint(29);
    return f11;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v32 = f11();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f11());
FuzzerInjectionPoint(33);
v32();