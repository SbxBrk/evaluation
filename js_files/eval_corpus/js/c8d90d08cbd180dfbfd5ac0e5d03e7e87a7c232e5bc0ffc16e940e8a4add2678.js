
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};

class C2 {

}

function f4() {

    return C2;

}

f4.prototype;

class C6 extends f4 {

    p() {

    }

}

new C2();

const v15 = {

    p(a12, a13) {

        return v1;

    },

    get f() {

        return f4;

    },

};

function f16() {

    return f16;

}

function f19() {

    return -6;

}

function f20() {

}

class C21 {

}

C21[Symbol.toPrimitive] = f19;

function f24() {

    const v27 = !(!(++C21));

    const t32 = d8.test.FastCAPI;

    const v32 = new t32();

    v32.enforce_range_compare_u32();

    v32.clamp_compare_i32();

    (-2444n).toLocaleString(-2444n, v27);

}

f24();

f24();

%OptimizeMaglevOnNextCall(f24);

f24();