
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.492120091847323,-1.7976931348623157e+308,654722.4629258495,3.0,NaN,-1.4833382625140017e+308,964.8096209194211,-1000.0,2.0];

const v1 = [0.8295947793576628,8.391276991786818,-3.6100122634736336e+307,1.7976931348623157e+308,-Infinity,0.635002076268338,-5.0];

const v2 = [-1318,6,2,2147483648];

const v3 = [827.2327787334566,61.92221100081383];

function* f4(a5, a6, a7) {

    const v8 = a5 ?? a5;

    const v9 = a5 ?? a5;

    const v10 = v9 ?? v9;

    const v11 = {};

    yield* v3;

    function f12() {

        return f12;

    }

    let [v13,v14,v15] = v2;

    const v16 = +v15;

    using v17 = v11;

    function f18(a19) {

        return a19;

    }

    f12[268435440] = v9;

    f4(v8, v1, v0, f18, v10);

    return v16;

}

const v21 = f4(v3, v0, v3);

try { v0.splice(...v21); } catch (e) {}

%OptimizeMaglevOnNextCall(f4);

f4();