
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9.321807813271889,1.1198438816740364e+307,1000.0,3.2006554728792924,247967.2980922365,-187763.8805226076,0.6563240586424623];

const v2 = [0.0,-5.0,5.0,-724.9732515562762,-9.692455816391611,1e-15];

const v3 = [0.8295947793576628,8.391276991786818,-3.6100122634736336e+307,1.7976931348623157e+308,-Infinity,0.635002076268338,-5.0];

const v4 = [827.2327787334566,61.92221100081383];

function* f5(a6, a7, a8) {

    const v9 = a6 ?? a6;

    const v10 = -498.17244625880465 ?? a6;

    const v11 = v10 ?? v10;

    const v12 = {};

    yield* v4;

    function f13() {

        return a6;

    }

    using v14 = v12;

    function f15(a16) {

    }

    f13[268435440] = v10;

    f5(v9, v3, v2, f15, v11);

    return a8;

}

const v18 = f5(f5, -498.17244625880465, v4);

try { v0.splice(...v18); } catch (e) {}

%OptimizeMaglevOnNextCall(f5);

f5();