
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.492120091847323,-1.7976931348623157e+308,654722.4629258495,3.0,NaN,-1.4833382625140017e+308,964.8096209194211,-1000.0,2.0];

const v1 = [0.8295947793576628,8.391276991786818,-3.6100122634736336e+307,1.7976931348623157e+308,-Infinity,0.635002076268338,-5.0];

const v2 = [-1318,6,2,2147483648];

const v3 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f4(a5, a6, a7) {

    const v8 = a5 ?? a5;

    a6 ?? a6;

    const v10 = a5 ?? a5;

    const v11 = v10 ?? v10;

    const v12 = {};

    yield* v3;

    function f13() {

        return v12;

    }

    let [v14,v15,v16] = v2;

    ~v16;

    using v18 = v12;

    function f19(a20) {

        return a20;

    }

    v2[268435440] = v10;

    f4(v8, v1, v0, f19, v11);

    return v0;

}

const v22 = f4();

try { v3.splice(...v22); } catch (e) {}

%OptimizeMaglevOnNextCall(f4);

f4();